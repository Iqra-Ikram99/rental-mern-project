import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, Phone } from 'lucide-react';

const InputField = ({
  label,
  type = 'text',
  name,
  placeholder,
  value,
  onChange,
  error,
  required = false,
  icon = null,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  const getIcon = () => {
    switch (icon) {
      case 'email':
        return <Mail size={20} />;
      case 'password':
        return <Lock size={20} />;
      case 'user':
        return <User size={20} />;
      case 'phone':
        return <Phone size={20} />;
      default:
        return null;
    }
  };

  return (
    <div className="mb-5">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <div className="text-gray-400">{getIcon()}</div>
          </div>
        )}
        <input
          type={isPassword && showPassword ? 'text' : type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`
            w-full ${icon ? 'pl-10' : 'pl-4'} pr-10 py-3 rounded-xl border 
            focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent
            transition-all duration-200 bg-white
            ${error ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'}
          `}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default InputField;