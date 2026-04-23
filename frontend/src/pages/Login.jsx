import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Loader2 } from 'lucide-react';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', password_confirmation: '' });
  const { login, register, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        await login({ email: formData.email, password: formData.password });
      } else {
        await register(formData);
      }
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cyber-black p-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyber-blue/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyber-purple/20 rounded-full blur-[100px]"></div>
      
      <div className="glass-card w-full max-w-md p-8 relative border-cyber-blue/30 shadow-neon-blue">
        <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">
          {isLogin ? 'SYSTEM ACCESS' : 'NEW OPERATIVE'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div>
              <label className="block text-sm text-gray-400 mb-2">Name</label>
              <input 
                type="text" required className="cyber-input w-full" 
                value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}
          <div>
            <label className="block text-sm text-gray-400 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-500" size={18} />
              <input 
                type="email" required className="cyber-input w-full pl-10" 
                value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Security Token (Password)</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-500" size={18} />
              <input 
                type="password" required className="cyber-input w-full pl-10" 
                value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>
          {!isLogin && (
            <div>
              <label className="block text-sm text-gray-400 mb-2">Confirm Token</label>
              <input 
                type="password" required className="cyber-input w-full" 
                value={formData.password_confirmation} onChange={(e) => setFormData({...formData, password_confirmation: e.target.value})}
              />
            </div>
          )}
          
          <button type="submit" disabled={isLoading} className="cyber-btn-blue w-full py-3 flex items-center justify-center gap-2">
            {isLoading ? <Loader2 className="animate-spin" /> : (isLogin ? 'AUTHENTICATE' : 'REGISTER')}
          </button>
        </form>
        
        <p className="mt-6 text-center text-gray-400 text-sm">
          {isLogin ? "Don't have access?" : "Already have access?"} 
          <button onClick={() => setIsLogin(!isLogin)} className="text-cyber-blue ml-2 hover:underline">
            {isLogin ? 'Request access' : 'Access system'}
          </button>
        </p>
      </div>
    </div>
  );
}
