import { useState } from 'react';
import { Link } from 'react-router-dom';

type AuthMode = 'login' | 'register';

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'register' && formData.password !== formData.confirmPassword) {
      alert('As senhas não coincidem.');
      return;
    }
    setSuccessMessage(
      mode === 'login'
        ? 'Login realizado com sucesso!'
        : 'Conta criada com sucesso!'
    );
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setSuccessMessage('');
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex flex-col">
      {/* Top bar */}
      <div className="px-4 py-4 flex items-center justify-between max-w-7xl mx-auto w-full">
        <Link to="/" className="flex items-center gap-2 text-[#4A3728] hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap">
          <i className="ri-arrow-left-line text-xl w-6 h-6 flex items-center justify-center"></i>
          <span className="text-sm font-medium">Voltar</span>
        </Link>
        <Link to="/">
          <img
            src="https://static.readdy.ai/image/b981faa5386cd5a7cacb8bd9659a0c7c/adb1609b968d36187ae3dc54a9445491.png"
            alt="Flor de Pequi"
            className="h-10 object-contain"
          />
        </Link>
        <div className="w-16" />
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-white rounded-2xl shadow-md px-8 py-10">
            {/* Title */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-[#4A3728] font-['Playfair_Display']">
                {mode === 'login' ? 'Bem-vinda de volta' : 'Criar conta'}
              </h1>
              <p className="text-sm text-[#4A3728]/60 mt-1">
                {mode === 'login'
                  ? 'Acesse sua conta para continuar'
                  : 'Junte-se à comunidade Flor de Pequi'}
              </p>
            </div>

            {/* Tab switcher */}
            <div className="flex bg-[#FAF8F3] rounded-full p-1 mb-8">
              <button
                onClick={() => switchMode('login')}
                className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  mode === 'login'
                    ? 'bg-[#D4A017] text-white shadow-sm'
                    : 'text-[#4A3728]/60 hover:text-[#4A3728]'
                }`}
              >
                Entrar
              </button>
              <button
                onClick={() => switchMode('register')}
                className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  mode === 'register'
                    ? 'bg-[#D4A017] text-white shadow-sm'
                    : 'text-[#4A3728]/60 hover:text-[#4A3728]'
                }`}
              >
                Cadastrar
              </button>
            </div>

            {/* Social buttons */}
            <div className="space-y-3 mb-6">
              <button className="w-full flex items-center justify-center gap-3 border border-[#4A3728]/15 rounded-md py-2.5 px-4 text-sm font-medium text-[#4A3728] hover:bg-[#FAF8F3] transition-colors cursor-pointer whitespace-nowrap">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-5 h-5"
                />
                Continuar com Google
              </button>
              <button className="w-full flex items-center justify-center gap-3 border border-[#4A3728]/15 rounded-md py-2.5 px-4 text-sm font-medium text-[#4A3728] hover:bg-[#FAF8F3] transition-colors cursor-pointer whitespace-nowrap">
                <i className="ri-apple-fill text-xl w-5 h-5 flex items-center justify-center text-black"></i>
                Continuar com Apple ID
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-[#4A3728]/10"></div>
              <span className="text-xs text-[#4A3728]/40 font-medium">ou</span>
              <div className="flex-1 h-px bg-[#4A3728]/10"></div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-[#4A3728]/70 mb-1.5 uppercase tracking-wide">
                    Nome completo
                  </label>
                  <div className="relative">
                    <i className="ri-user-line absolute left-3 top-1/2 -translate-y-1/2 text-[#4A3728]/40 w-5 h-5 flex items-center justify-center"></i>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      required
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-[#4A3728]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4A017]/50 focus:border-[#D4A017] bg-white text-[#4A3728] placeholder-[#4A3728]/30 transition-all"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#4A3728]/70 mb-1.5 uppercase tracking-wide">
                  E-mail
                </label>
                <div className="relative">
                  <i className="ri-mail-line absolute left-3 top-1/2 -translate-y-1/2 text-[#4A3728]/40 w-5 h-5 flex items-center justify-center"></i>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    required
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-[#4A3728]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4A017]/50 focus:border-[#D4A017] bg-white text-[#4A3728] placeholder-[#4A3728]/30 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3728]/70 mb-1.5 uppercase tracking-wide">
                  Senha
                </label>
                <div className="relative">
                  <i className="ri-lock-line absolute left-3 top-1/2 -translate-y-1/2 text-[#4A3728]/40 w-5 h-5 flex items-center justify-center"></i>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    className="w-full pl-10 pr-10 py-2.5 text-sm border border-[#4A3728]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4A017]/50 focus:border-[#D4A017] bg-white text-[#4A3728] placeholder-[#4A3728]/30 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4A3728]/40 hover:text-[#4A3728] cursor-pointer w-5 h-5 flex items-center justify-center"
                  >
                    <i className={showPassword ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                  </button>
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-[#4A3728]/70 mb-1.5 uppercase tracking-wide">
                    Confirmar senha
                  </label>
                  <div className="relative">
                    <i className="ri-lock-line absolute left-3 top-1/2 -translate-y-1/2 text-[#4A3728]/40 w-5 h-5 flex items-center justify-center"></i>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      required
                      className="w-full pl-10 pr-10 py-2.5 text-sm border border-[#4A3728]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4A017]/50 focus:border-[#D4A017] bg-white text-[#4A3728] placeholder-[#4A3728]/30 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4A3728]/40 hover:text-[#4A3728] cursor-pointer w-5 h-5 flex items-center justify-center"
                    >
                      <i className={showConfirmPassword ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                    </button>
                  </div>
                </div>
              )}

              {mode === 'login' && (
                <div className="text-right">
                  <button type="button" className="text-xs text-[#D4A017] hover:underline cursor-pointer whitespace-nowrap">
                    Esqueci minha senha
                  </button>
                </div>
              )}

              {/* Success message */}
              {successMessage && (
                <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-md px-4 py-3 text-sm">
                  <i className="ri-checkbox-circle-line w-5 h-5 flex items-center justify-center"></i>
                  {successMessage}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#D4A017] hover:bg-[#B8891A] text-white font-semibold py-3 rounded-md transition-colors duration-200 cursor-pointer whitespace-nowrap text-sm mt-2"
              >
                {mode === 'login' ? 'Entrar na minha conta' : 'Criar minha conta'}
              </button>
            </form>

            {/* Terms for register */}
            {mode === 'register' && (
              <p className="text-xs text-[#4A3728]/50 text-center mt-4 leading-relaxed">
                Ao criar uma conta, você concorda com nossos{' '}
                <span className="text-[#D4A017] cursor-pointer hover:underline">Termos de Uso</span>{' '}
                e{' '}
                <span className="text-[#D4A017] cursor-pointer hover:underline">Política de Privacidade</span>.
              </p>
            )}
          </div>

          {/* Bottom note */}
          <p className="text-center text-xs text-[#4A3728]/40 mt-6">
            &copy; 2025 Flor de Pequi - Moda Evangélica
          </p>
        </div>
      </div>
    </div>
  );
}
