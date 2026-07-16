"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import imgLogo from "@/imports/TelaInicial/85f057d4543526b11d4a67c9392b1bc62a7d06cd.png";

type Mode = "login" | "register" | "forgot";

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (mode === "forgot") {
      setSubmitted(true);
      return;
    }
    router.push("/clientes-eco-beta");
  }

  return (
    <div
      className="min-h-[calc(100vh-110px)] flex items-center justify-center px-4 py-12"
      style={{ backgroundColor: "#f7faf8", fontFamily: "'Inter', sans-serif" }}
    >
      <div className="w-full max-w-[440px]">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="flex flex-col items-center py-10 px-8" style={{ backgroundColor: "#00a830" }}>
            <img src={imgLogo.src} alt="Eco Beta logo" className="h-14 w-auto object-contain mb-4 brightness-0 invert" />
            <h1 className="font-black text-white text-center" style={{ fontSize: "22px", fontWeight: 900 }}>
              {mode === "login" && "Iniciar sessão"}
              {mode === "register" && "Criar conta"}
              {mode === "forgot" && "Recuperar senha"}
            </h1>
            <p className="text-white opacity-80 mt-1 text-center" style={{ fontSize: "13px" }}>
              {mode === "login" && "Aceda à sua conta Eco Beta"}
              {mode === "register" && "Junte-se à comunidade Eco Beta"}
              {mode === "forgot" && "Enviaremos um link para o seu email"}
            </p>
          </div>

          <div className="px-8 py-8">
            {submitted && mode === "forgot" ? (
              <div className="text-center py-4">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: "#e8f8ed" }}
                >
                  <ArrowRight size={28} style={{ color: "#00a830" }} />
                </div>
                <h2 className="font-bold mb-2" style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a1a" }}>
                  Email enviado!
                </h2>
                <p style={{ fontSize: "14px", color: "#666" }}>
                  Verifique a caixa de entrada de <strong>{email}</strong> para redefinir a sua senha.
                </p>
                <button
                  onClick={() => {
                    setMode("login");
                    setSubmitted(false);
                  }}
                  className="mt-6 font-bold underline"
                  style={{ fontSize: "14px", color: "#00a830", fontWeight: 700 }}
                >
                  Voltar ao início de sessão
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                {mode === "register" && (
                  <div className="flex flex-col gap-1">
                    <label className="font-bold" style={{ fontSize: "13px", fontWeight: 700, color: "#353535" }}>
                      Nome completo
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="O seu nome"
                      className="w-full px-4 py-3 rounded-xl border outline-none transition-colors focus:border-[#00a830]"
                      style={{ fontSize: "14px", borderColor: "#e0e0e0", color: "#353535" }}
                    />
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <label className="font-bold" style={{ fontSize: "13px", fontWeight: 700, color: "#353535" }}>
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@exemplo.com"
                    className="w-full px-4 py-3 rounded-xl border outline-none transition-colors focus:border-[#00a830]"
                    style={{ fontSize: "14px", borderColor: "#e0e0e0", color: "#353535" }}
                  />
                </div>

                {mode !== "forgot" && (
                  <div className="flex flex-col gap-1">
                    <label className="font-bold" style={{ fontSize: "13px", fontWeight: 700, color: "#353535" }}>
                      Senha
                    </label>
                    <div className="relative">
                      <input
                        type={showPass ? "text" : "password"}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 pr-12 rounded-xl border outline-none transition-colors focus:border-[#00a830]"
                        style={{ fontSize: "14px", borderColor: "#e0e0e0", color: "#353535" }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        aria-label={showPass ? "Ocultar senha" : "Mostrar senha"}
                      >
                        {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                )}

                {mode === "login" && (
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="self-end font-bold hover:underline"
                    style={{ fontSize: "13px", color: "#00a830", fontWeight: 700 }}
                  >
                    Esqueci a senha
                  </button>
                )}

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-bold text-white transition-opacity hover:opacity-85 mt-2"
                  style={{ backgroundColor: "#00a830", fontSize: "15px", fontWeight: 700 }}
                >
                  {mode === "login" && "Entrar"}
                  {mode === "register" && "Criar conta"}
                  {mode === "forgot" && "Enviar link de recuperação"}
                </button>
              </form>
            )}

            {!submitted && (
              <div className="mt-6 text-center" style={{ fontSize: "13px", color: "#888" }}>
                {mode === "login" ? (
                  <>
                    Ainda não tem conta?{" "}
                    <button
                      onClick={() => setMode("register")}
                      className="font-bold hover:underline"
                      style={{ color: "#00a830", fontWeight: 700 }}
                    >
                      Registar-se
                    </button>
                  </>
                ) : (
                  <>
                    Já tem conta?{" "}
                    <button
                      onClick={() => setMode("login")}
                      className="font-bold hover:underline"
                      style={{ color: "#00a830", fontWeight: 700 }}
                    >
                      Iniciar sessão
                    </button>
                  </>
                )}
              </div>
            )}

            <div className="mt-5 text-center">
              <Link href="/" className="text-xs hover:underline" style={{ color: "#b5b5b5", fontSize: "12px" }}>
                ← Voltar ao início
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
