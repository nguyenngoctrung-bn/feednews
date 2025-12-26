
import React, { useState } from 'react';
import { Lock, User, ArrowLeft, LogIn } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onBackToMagazine: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onBackToMagazine }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Cập nhật: Kiểm tra user: admin / pass: admin
    if (username === 'admin' && password === 'admin') {
      onLoginSuccess();
    } else {
      setError('Tên đăng nhập hoặc mật khẩu không chính xác!');
    }
  };

  return (
    <div className="min-h-screen bg-blue-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-400 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden relative z-10 animate-in zoom-in duration-300">
        <div className="p-8 md:p-12">
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 p-2 bg-white rounded-2xl shadow-lg border border-gray-100">
              <img 
                src="https://hiephoithucanchannuoi.vn/upload/ICON/HH%20X%20Duong.png" 
                alt="VFA Logo" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          
          <div className="text-center mb-10">
            <h2 className="text-2xl font-black text-blue-900 uppercase tracking-tight">Hệ thống Quản trị</h2>
            <p className="text-gray-400 text-xs font-bold uppercase mt-2 tracking-widest">Tạp chí Điện tử VFA</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-xs font-bold text-center animate-pulse">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Tên đăng nhập</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-900 transition-colors" size={18} />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-900/10 focus:bg-white transition-all text-sm font-medium"
                  placeholder="Nhập tài khoản (admin)..."
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Mật khẩu</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-900 transition-colors" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-900/10 focus:bg-white transition-all text-sm font-medium"
                  placeholder="Nhập mật khẩu (admin)..."
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-blue-900 text-white font-black uppercase tracking-[0.2em] py-4 rounded-xl shadow-lg hover:bg-amber-500 hover:shadow-amber-500/20 transition-all flex items-center justify-center gap-2 group"
            >
              <LogIn size={18} className="group-hover:translate-x-1 transition-transform" /> Đăng nhập
            </button>
          </form>
        </div>

        <div className="bg-gray-50 p-6 text-center">
          <button 
            onClick={onBackToMagazine}
            className="text-gray-400 hover:text-blue-900 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 mx-auto transition-colors"
          >
            <ArrowLeft size={14} /> Quay lại trang tin
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
