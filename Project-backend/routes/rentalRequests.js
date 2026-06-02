// backend/routes/rentalRequests.js
const express = require('express');
const router = express.Router();
const RentalRequest = require('../models/RentalRequest');
const auth = require('../middleware/auth');

// Helper function to create notification (temporary until notifications are set up)
const createSimpleNotification = async (userId, type, message, relatedId) => {
  try {
    // Check if Notification model exists, if not, just log
    let Notification;
    try {
      Notification = require('../models/Notification');
    } catch (e) {
      console.log('Notification model not yet created');
      return null;
    }
    
    const notification = new Notification({
      userId,
      type,
      message,
      relatedId,
      createdAt: new Date()
    });
    await notification.save();
    return notification;
  } catch (error) {
    console.log('Could not create notification:', error.message);
    return null;
  }
};

// POST /api/rental-requests - Create a rental request
router.post('/', auth, async (req, res) => {
  try {
    const {
      itemId,
      itemName,
      itemOwner,
      renterId,
      renterName,
      renterEmail,
      renterPhone,
      startDate,
      endDate,
      totalDays,
      totalAmount,
      message
    } = req.body;

    console.log('📝 Creating rental request for:', itemName);
    console.log('👤 Owner ID:', itemOwner);
    console.log('👤 Renter ID:', renterId || req.user.userId);

    const rentalRequest = new RentalRequest({
      itemId,
      itemName,
      itemOwner,
      renterId: renterId || req.user.userId,
      renterName: renterName || req.user.fullName,
      renterEmail: renterEmail || req.user.email,
      renterPhone: renterPhone || '',
      startDate,
      endDate,
      totalDays,
      totalAmount,
      message: message || '',
      status: 'pending',
      createdAt: new Date()
    });

    await rentalRequest.save();
    console.log('✅ Rental request saved:', rentalRequest._id);

    // Try to create notification for owner
    await createSimpleNotification(
      itemOwner,
      'new_request',
      `📝 New rental request from ${renterName || req.user.fullName} for "${itemName}"`,
      rentalRequest._id
    );

    res.status(201).json({ 
      success: true, 
      data: rentalRequest,
      message: 'Request sent successfully'
    });
  } catch (error) {
    console.error('Create rental request error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error: ' + error.message 
    });
  }
});

// GET /api/rental-requests/received - Get requests for items I own
router.get('/received', auth, async (req, res) => {
  try {
    const userId = req.user.userId;
    console.log('📋 Fetching received requests for user:', userId);
    
    const requests = await RentalRequest.find({ itemOwner: userId })
      .sort({ createdAt: -1 });
    
    console.log(`✅ Found ${requests.length} received requests`);
    
    res.json({ 
      success: true, 
      data: requests 
    });
  } catch (error) {
    console.error('Get received requests error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error: ' + error.message 
    });
  }
});

// GET /api/rental-requests/sent - Get requests I have sent
router.get('/sent', auth, async (req, res) => {
  try {
    const userId = req.user.userId;
    console.log('📋 Fetching sent requests for user:', userId);
    
    const requests = await RentalRequest.find({ renterId: userId })
      .sort({ createdAt: -1 });
    
    console.log(`✅ Found ${requests.length} sent requests`);
    
    res.json({ 
      success: true, 
      data: requests 
    });
  } catch (error) {
    console.error('Get sent requests error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error: ' + error.message 
    });
  }
});

// GET /api/rental-requests/approved - Get approved requests for checkout
router.get('/approved', auth, async (req, res) => {
  try {
    const userId = req.user.userId;
    console.log('📋 Fetching approved requests for user:', userId);
    
    const approvedRequests = await RentalRequest.find({
      renterId: userId,
      status: 'approved'
    }).sort({ createdAt: -1 });
    
    console.log(`✅ Found ${approvedRequests.length} approved requests`);
    
    res.json({ 
      success: true, 
      data: approvedRequests 
    });
  } catch (error) {
    console.error('Get approved requests error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error: ' + error.message 
    });
  }
});

// PUT /api/rental-requests/:id/status - Update request status (approve/reject)
router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const requestId = req.params.id;
    
    console.log(`📝 Updating request ${requestId} to status: ${status}`);
    
    const request = await RentalRequest.findById(requestId);
    
    if (!request) {
      console.log('❌ Request not found:', requestId);
      return res.status(404).json({ 
        success: false, 
        message: 'Request not found' 
      });
    }
    
    console.log('📋 Request found:', {
      id: request._id,
      itemName: request.itemName,
      itemOwner: request.itemOwner,
      currentStatus: request.status
    });
    
    // Check if user is the owner
    const userId = req.user.userId;
    if (request.itemOwner.toString() !== userId.toString()) {
      console.log('❌ Unauthorized - User:', userId, 'Owner:', request.itemOwner);
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized - you are not the owner of this item' 
      });
    }
    
    request.status = status;
    request.respondedAt = new Date();
    await request.save();
    
    console.log(`✅ Request ${requestId} ${status} successfully`);
    
    // Try to create notification for renter
    const notificationMessage = status === 'approved'
      ? `✅ Your rental request for "${request.itemName}" has been APPROVED! You can now proceed to checkout.`
      : `❌ Your rental request for "${request.itemName}" has been REJECTED by the owner.`;
    
    await createSimpleNotification(
      request.renterId,
      status === 'approved' ? 'request_approved' : 'request_rejected',
      notificationMessage,
      request._id
    );
    
    res.json({ 
      success: true, 
      data: request,
      message: `Request ${status} successfully`
    });
  } catch (error) {
    console.error('Update request status error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error: ' + error.message 
    });
  }
});

// DELETE /api/rental-requests/:id - Cancel a request
router.delete('/:id', auth, async (req, res) => {
  try {
    const request = await RentalRequest.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({ 
        success: false, 
        message: 'Request not found' 
      });
    }
    
    const userId = req.user.userId;
    if (request.renterId.toString() !== userId.toString()) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized' 
      });
    }
    
    if (request.status !== 'pending') {
      return res.status(400).json({ 
        success: false, 
        message: 'Cannot cancel a request that is already ' + request.status 
      });
    }
    
    await request.deleteOne();
    
    console.log(`🗑️ Request ${request._id} cancelled by user ${userId}`);
    
    res.json({ 
      success: true, 
      message: 'Request cancelled successfully' 
    });
  } catch (error) {
    console.error('Cancel request error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error: ' + error.message 
    });
  }
});

module.exports = router;