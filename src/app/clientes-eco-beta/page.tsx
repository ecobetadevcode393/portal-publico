

"use client";

import { useState } from "react";

import {
  Recycle, QrCode, ChevronDown, ChevronRight, CreditCard, Truck,
  LogOut, User, Phone, Mail, FileText, CheckCircle, X, AlertCircle
} from "lucide-react";

// ─── Mock data ────────────────────────────────────────────────────────────────

const MATERIALS = [
  { id: "papel",      label: "Papel / Papelão",        pointsPerKg: 5,  emoji: "📄" },
  { id: "plastico",   label: "Plástico",                pointsPerKg: 8,  emoji: "🧴" },
  { id: "vidro",      label: "Vidro",                   pointsPerKg: 6,  emoji: "🫙" },
  { id: "metal",      label: "Metal / Alumínio",        pointsPerKg: 12, emoji: "🥫" },
  { id: "organico",   label: "Orgânico",                pointsPerKg: 3,  emoji: "🌿" },
  { id: "eletronico", label: "Eletrônico (e-waste)",    pointsPerKg: 20, emoji: "📱" },
  { id: "oleo",       label: "Óleo de Cozinha",         pointsPerKg: 10, emoji: "🛢️" },
];

const VALID_AGENT_CODES = ["ECO-001", "ECO-002", "ECO-123", "AGENT-007", "BETA-2024", "ECO-BETA"];

const MOCK_USER = {
  name: "NGUIZE CHIWOLOLO",
  nif: "007125243LA045",
  phone: "940926040",
  email: "nguizechiwololo@ecobeta.ao",
  tier: "ECO OURO",
  points: 10000,
};

interface HistoryItem {
  id: string;
  campaign: string;
  code: string;
  pts: string;
  kzs: string;
  dateIn: string;
  weightIn: string;
  dateOut: string;
  weightOut: string;
}

const HISTORY_MOCK: HistoryItem[] = [
  {
    id: "1",
    campaign: "Dia Normal",
    code: "#656*77500*1#",
    pts: "10.000,00",
    kzs: "5.000,00",
    dateIn: "13 JULH, 12:30",
    weightIn: "1000 KG",
    dateOut: "13 JULH, 12:30",
    weightOut: "1000 KG",
  },
  {
    id: "2",
    campaign: "Fim de Semana 10×1,5",
    code: "#656*77511*1#",
    pts: "10.000,00",
    kzs: "5.000,00",
    dateIn: "19 JULH, 7:30",
    weightIn: "667 KG",
    dateOut: "19 JULH, 16:30",
    weightOut: "667 KG",
  },
  {
    id: "3",
    campaign: "Campanha Normal - 10×2,0",
    code: "#656*77522*1#",
    pts: "10.000,00",
    kzs: "5.000,00",
    dateIn: "13 JULH, 15:30",
    weightIn: "500 KG",
    dateOut: "13 JULH, 15:30",
    weightOut: "500 KG",
  },
  {
    id: "4",
    campaign: "SEMANA MALUCA 10×1,5×2,0",
    code: "#666*77500*1#",
    pts: "10.000,00",
    kzs: "5.000,00",
    dateIn: "26 JULH, 12:30",
    weightIn: "333 KG",
    dateOut: "26 JULH, 12:30",
    weightOut: "333 KG",
  },
];

// ─── Types ────────────────────────────────────────────────────────────────────

type Tab = "reciclar" | "qrcode";
type NavTab = "reciclar" | "pagamento" | "delivery";
type ModalState = "idle" | "success" | "error";

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [navTab, setNavTab] = useState<NavTab>("reciclar");
  const [totalPoints, setTotalPoints] = useState(MOCK_USER.points);

  return (
    <div className="min-h-screen bg-[#f6f8fa] flex items-center justify-center p-4" style={{ fontFamily: "'Sen', sans-serif" }}>
      <div className="w-full max-w-5xl flex rounded-2xl overflow-hidden shadow-2xl bg-white" style={{ minHeight: 680 }}>

        {/* Sidebar — shared across views */}
        <Sidebar />

        {/* Main panel */}
        <div className="flex-1 flex flex-col min-w-0">
          {navTab === "reciclar" && (
            <ReciclarView totalPoints={totalPoints} onPointsEarned={pts => setTotalPoints(p => p + pts)} />
          )}
          {navTab === "pagamento" && (
            <PagamentoView totalPoints={totalPoints} />
          )}
          {navTab === "delivery" && (
            <DeliveryView />
          )}

          {/* Bottom nav */}
          <div className="border-t border-[#f0f0f0] bg-[#f6f8fa] px-8 py-3 mt-auto">
            <div className="flex items-center justify-around">
              <NavButton
                icon={<Recycle size={22} />}
                label="RECICLAR"
                active={navTab === "reciclar"}
                onClick={() => setNavTab("reciclar")}
                barColor="bg-[#fb6d3a]"
              />
              <NavButton
                icon={<CreditCard size={22} />}
                label="PAGAMENTO"
                active={navTab === "pagamento"}
                onClick={() => setNavTab("pagamento")}
                barColor="bg-[#fb6d3a]"
              />
              <NavButton
                icon={<Truck size={22} />}
                label="RECEBER MEU DELIVERY"
                active={navTab === "delivery"}
                onClick={() => setNavTab("delivery")}
                barColor="bg-[#fb6d3a]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

function Sidebar() {
  return (
    <div className="w-72 flex-shrink-0 bg-[#00bf63] flex flex-col">
      <div className="pt-8 px-6 pb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-[#0097B2] flex items-center justify-center flex-shrink-0">
            <User size={32} className="text-white" />
          </div>
          <p className="text-white font-bold text-base leading-tight">{MOCK_USER.name}</p>
        </div>
        <div className="inline-block bg-white/20 rounded-full px-4 py-1">
          <span className="text-[#ebb329] font-bold text-sm tracking-wide">{MOCK_USER.tier}</span>
        </div>
      </div>

      <div className="mx-4 bg-[#f6f8fa] rounded-2xl flex-1 overflow-hidden">
        <InfoRow icon={<User size={16} className="text-[#fb6f3d]" />}       label="NOME COMPLETO"      value={MOCK_USER.name} />
        <InfoRow icon={<FileText size={16} className="text-[#0097B2]" />}    label="NIF"                value={MOCK_USER.nif} />
        <InfoRow icon={<Phone size={16} className="text-[#369BFF]" />}       label="NÚMERO DO TELEFONE" value={MOCK_USER.phone} />
        <InfoRow icon={<Mail size={16} className="text-[#0097B2]" />}        label="EMAIL"              value={MOCK_USER.email} />
      </div>

      <div className="p-4 flex items-center gap-3 cursor-pointer hover:bg-white/10 transition-colors rounded-xl mx-2 mb-2">
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
          <LogOut size={18} className="text-[#fb4a59]" />
        </div>
        <div>
          <p className="text-white text-xs uppercase tracking-wide">Terminar a minha sessão</p>
          <p className="text-[#fb4a59] text-xs font-bold">SAIR</p>
        </div>
      </div>
    </div>
  );
}

// ─── Reciclar view ────────────────────────────────────────────────────────────

function ReciclarView({ totalPoints, onPointsEarned }: { totalPoints: number; onPointsEarned: (pts: number) => void }) {
  const [activeTab, setActiveTab] = useState<Tab>("reciclar");
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [weight, setWeight] = useState("");
  const [agentCode, setAgentCode] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [modalState, setModalState] = useState<ModalState>("idle");
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const materialData = MATERIALS.find(m => m.id === selectedMaterial);
  const estimatedPoints = materialData && weight ? Math.round(parseFloat(weight) * materialData.pointsPerKg) : 0;

  function validate() {
    const e: Record<string, string> = {};
    if (!selectedMaterial) e.material = "Selecione um material";
    if (!weight || isNaN(parseFloat(weight)) || parseFloat(weight) <= 0) e.weight = "Informe um peso válido";
    if (!agentCode.trim()) e.agentCode = "Informe o código do agente";
    return e;
  }

  function handleFinalizar() {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    const valid = VALID_AGENT_CODES.includes(agentCode.trim().toUpperCase());
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (valid) {
        const pts = Math.round(parseFloat(weight) * (materialData?.pointsPerKg ?? 0));
        setEarnedPoints(pts);
        onPointsEarned(pts);
        setModalState("success");
        setSelectedMaterial(""); setWeight(""); setAgentCode("");
      } else {
        setModalState("error");
      }
    }, 1200);
  }

  return (
    <>
      <div className="flex items-center justify-between px-8 pt-6 pb-2">
        <p className="text-[#ff3326] text-xs font-semibold uppercase tracking-wide">
          SELECIONE O MATERIAL (TIPO DE RESÍDUO) E INFORME O PESO.
        </p>
        <CartBadge />
      </div>

      <div className="px-8 py-3">
        <p className="text-[#1e1d1d] text-base">
          Meus Pontos :{" "}
          <span className="text-[#059c6a] font-bold text-2xl">
            {totalPoints.toLocaleString("pt-AO", { minimumFractionDigits: 2 })}{" "}
          </span>
          <span className="text-base">pts</span>
        </p>
      </div>

      <div className="px-8 pb-6 flex-1">
        <h2 className="text-[#32343e] text-xl font-normal uppercase mb-1">RECICLAR</h2>
        <div className="flex items-center justify-between mb-5">
          <p className="text-[#32343e] text-lg">Ação</p>
          <button className="flex items-center gap-1 text-[#333] text-sm hover:text-[#00bf63] transition-colors">
            Selecionar <ChevronRight size={14} className="text-[#A0A5BA]" />
          </button>
        </div>

        {/* Action tabs */}
        <div className="flex gap-3 mb-5">
          {(["reciclar", "qrcode"] as Tab[]).map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full shadow-md transition-all font-bold text-sm ${activeTab === t ? "bg-white text-[#32343e] shadow-[12px_12px_30px_0px_rgba(150,150,154,0.25)]" : "bg-white/60 text-[#999]"}`}>
              <div className="w-10 h-10 rounded-2xl bg-[#d7e4e6] flex items-center justify-center">
                {t === "reciclar" ? <Recycle size={18} className="text-[#0097B2]" /> : <QrCode size={18} className="text-[#32343e]" />}
              </div>
              {t === "reciclar" ? "Reciclar" : "QR CODE"}
            </button>
          ))}
        </div>

        {activeTab === "reciclar" ? (
          <div className="space-y-3">
            {/* Material */}
            <div className="relative">
              <button onClick={() => setDropdownOpen(o => !o)}
                className={`w-full h-[62px] rounded-2xl bg-[#f6f6f6] flex items-center justify-between px-5 text-left transition-all ${errors.material ? "ring-2 ring-red-400" : ""}`}>
                <span className={materialData ? "text-[#32343e] text-base font-semibold" : "text-[#676767] text-lg"}>
                  {materialData ? `${materialData.emoji} ${materialData.label}` : "Material"}
                </span>
                <ChevronDown size={22} className={`text-[#676767] transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>
              {errors.material && <p className="text-red-500 text-xs mt-1 px-2">{errors.material}</p>}
              {dropdownOpen && (
                <div className="absolute top-full mt-1 left-0 right-0 bg-white rounded-2xl shadow-xl z-20 overflow-hidden border border-[#f0f0f0]">
                  {MATERIALS.map(m => (
                    <button key={m.id}
                      onClick={() => { setSelectedMaterial(m.id); setDropdownOpen(false); setErrors(e => ({ ...e, material: "" })); }}
                      className="w-full flex items-center gap-3 px-5 py-3 hover:bg-[#f6f8fa] transition-colors text-left">
                      <span className="text-xl">{m.emoji}</span>
                      <span className="flex-1 text-[#32343e] font-semibold text-sm">{m.label}</span>
                      <span className="text-[#00bf63] text-xs font-bold">{m.pointsPerKg} pts/kg</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Weight */}
            <div>
              <div className={`w-full h-[62px] rounded-2xl bg-[#f6f6f6] flex items-center px-5 ${errors.weight ? "ring-2 ring-red-400" : ""}`}>
                <input type="number" min="0" step="0.1" placeholder="Peso Contabilizado (kg)"
                  value={weight} onChange={e => { setWeight(e.target.value); setErrors(err => ({ ...err, weight: "" })); }}
                  className="flex-1 bg-transparent text-[#676767] text-lg placeholder:text-[#676767] outline-none"
                  style={{ fontFamily: "'Sen', sans-serif" }} />
                {weight && <span className="text-[#999] text-sm">kg</span>}
              </div>
              {errors.weight && <p className="text-red-500 text-xs mt-1 px-2">{errors.weight}</p>}
            </div>

            {/* Agent code */}
            <div>
              <div className={`w-full h-[62px] rounded-2xl bg-[#f6f6f6] flex items-center px-5 ${errors.agentCode ? "ring-2 ring-red-400" : ""}`}>
                <input type="text" placeholder="Código do Agente Eco beta"
                  value={agentCode} onChange={e => { setAgentCode(e.target.value); setErrors(err => ({ ...err, agentCode: "" })); }}
                  className="flex-1 bg-transparent text-[#676767] text-lg placeholder:text-[#676767] outline-none uppercase"
                  style={{ fontFamily: "'Sen', sans-serif" }} />
              </div>
              {errors.agentCode && <p className="text-red-500 text-xs mt-1 px-2">{errors.agentCode}</p>}
              <p className="text-[#aaa] text-xs mt-1 px-2">Códigos válidos: ECO-001, ECO-002, ECO-123, AGENT-007, BETA-2024, ECO-BETA</p>
            </div>

            {estimatedPoints > 0 && (
              <div className="bg-[#e8faf2] rounded-2xl px-5 py-3 flex items-center justify-between">
                <span className="text-[#059c6a] text-sm font-semibold">Pontos estimados</span>
                <span className="text-[#059c6a] text-xl font-bold">+{estimatedPoints} pts</span>
              </div>
            )}

            <button onClick={handleFinalizar} disabled={loading}
              className="w-full h-[62px] bg-[#00bf63] rounded-xl flex items-center justify-center text-white font-bold text-sm uppercase tracking-widest hover:bg-[#00a856] transition-colors disabled:opacity-70">
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Validando...
                </span>
              ) : "FINALIZAR"}
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 gap-4">
            <div className="w-48 h-48 bg-[#f6f6f6] rounded-2xl flex items-center justify-center">
              <QrCode size={100} className="text-[#32343e]" />
            </div>
            <p className="text-[#676767] text-sm text-center">Apresente o QR Code ao agente ECO<br />para validar a reciclagem</p>
            <div className="bg-[#f6f6f6] rounded-2xl px-6 py-3 text-center">
              <p className="text-xs text-[#999] uppercase tracking-wide mb-1">Código único</p>
              <p className="text-[#32343e] font-bold text-lg tracking-widest">ECO-007125</p>
            </div>
          </div>
        )}
      </div>

      {/* Success modal */}
      {modalState === "success" && (
        <Modal onClose={() => setModalState("idle")}>
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="w-20 h-20 rounded-full bg-[#e8faf2] flex items-center justify-center">
              <CheckCircle size={48} className="text-[#00bf63]" />
            </div>
            <h3 className="text-[#32343e] text-2xl font-bold">Reciclagem Validada!</h3>
            <p className="text-[#676767] text-sm">Descarte registado com sucesso pelo agente ECO beta.</p>
            <div className="bg-[#e8faf2] rounded-2xl px-10 py-4 w-full">
              <p className="text-[#059c6a] text-sm font-semibold mb-1">Pontos ganhos</p>
              <p className="text-[#059c6a] text-4xl font-bold">+{earnedPoints}</p>
              <p className="text-[#059c6a] text-sm">pontos</p>
            </div>
            <div className="w-full bg-[#f6f8fa] rounded-2xl px-6 py-3 flex justify-between items-center">
              <span className="text-[#676767] text-sm">Total de pontos</span>
              <span className="text-[#059c6a] font-bold text-lg">{totalPoints.toLocaleString("pt-AO", { minimumFractionDigits: 2 })} pts</span>
            </div>
            <button onClick={() => setModalState("idle")}
              className="w-full h-12 bg-[#00bf63] rounded-xl text-white font-bold uppercase tracking-widest hover:bg-[#00a856] transition-colors">
              Continuar
            </button>
          </div>
        </Modal>
      )}

      {/* Error modal */}
      {modalState === "error" && (
        <Modal onClose={() => setModalState("idle")}>
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center">
              <AlertCircle size={48} className="text-red-500" />
            </div>
            <h3 className="text-[#32343e] text-2xl font-bold">Código Inválido</h3>
            <p className="text-[#676767] text-sm">O código do agente inserido não é válido.<br />Verifique com o agente ECO beta e tente novamente.</p>
            <button onClick={() => setModalState("idle")}
              className="w-full h-12 bg-[#32343e] rounded-xl text-white font-bold uppercase tracking-widest hover:bg-[#444] transition-colors">
              Tentar Novamente
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}

// ─── Pagamento view ───────────────────────────────────────────────────────────

function PagamentoView({ totalPoints }: { totalPoints: number }) {
  const [verifyModal, setVerifyModal] = useState<HistoryItem | null>(null);
  const [expiredModal, setExpiredModal] = useState<HistoryItem | null>(null);

  return (
    <>
      <div className="flex items-center justify-between px-8 pt-6 pb-4">
        <div />
        <CartBadge />
      </div>

      <div className="px-8 pb-2">
        <p className="text-[#181c2e] text-base">
          <span className="font-normal">Meu Histórico</span>
          <span className="text-[#6b6e82] text-[12px] ml-2">— Detalhes dos pontos que vai ao saque</span>
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-8 pb-4 space-y-0">
        {HISTORY_MOCK.map((item, idx) => (
          <HistoryRow
            key={item.id}
            item={item}
            isFirst={idx === 0}
            onVerify={() => setVerifyModal(item)}
            onExpired={() => setExpiredModal(item)}
          />
        ))}
      </div>

      {/* Verification modal */}
      {verifyModal && (
        <Modal onClose={() => setVerifyModal(null)}>
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center">
              <CheckCircle size={36} className="text-[#a03bb1]" />
            </div>
            <h3 className="text-[#32343e] text-xl font-bold">Pedir Verificação</h3>
            <p className="text-[#6b6e82] text-sm">Campanha: <span className="font-bold text-[#32343e]">{verifyModal.campaign}</span></p>
            <div className="w-full bg-[#f6f8fa] rounded-2xl px-5 py-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#6b6e82]">Código</span>
                <span className="text-[#6b6e82] underline font-semibold">{verifyModal.code}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6b6e82]">Pontos</span>
                <span className="text-[#0097b2] font-bold">{verifyModal.pts} PTS</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6b6e82]">Valor</span>
                <span className="text-[#0097b2] font-bold">{verifyModal.kzs} Kzs</span>
              </div>
            </div>
            <p className="text-[#6b6e82] text-xs">A solicitação de verificação foi enviada ao agente ECO. Aguarde a confirmação.</p>
            <button onClick={() => setVerifyModal(null)}
              className="w-full h-12 bg-[#a03bb1] rounded-xl text-white font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">
              OK
            </button>
          </div>
        </Modal>
      )}

      {/* Expired modal */}
      {expiredModal && (
        <Modal onClose={() => setExpiredModal(null)}>
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
              <AlertCircle size={36} className="text-[#fb4a59]" />
            </div>
            <h3 className="text-[#32343e] text-xl font-bold">Reportar Expirado</h3>
            <p className="text-[#6b6e82] text-sm">Campanha: <span className="font-bold text-[#32343e]">{expiredModal.campaign}</span></p>
            <p className="text-[#6b6e82] text-sm">Código: <span className="underline">{expiredModal.code}</span></p>
            <p className="text-[#6b6e82] text-xs">Confirma que este registo está expirado e pretende reportar ao suporte?</p>
            <div className="flex gap-3 w-full">
              <button onClick={() => setExpiredModal(null)}
                className="flex-1 h-12 bg-[#f6f8fa] rounded-xl text-[#32343e] font-bold uppercase text-sm hover:bg-gray-200 transition-colors">
                Cancelar
              </button>
              <button onClick={() => setExpiredModal(null)}
                className="flex-1 h-12 bg-[#fb4a59] rounded-xl text-white font-bold uppercase text-sm hover:opacity-90 transition-opacity">
                Confirmar
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}

function HistoryRow({ item, isFirst, onVerify, onExpired }: {
  item: HistoryItem; isFirst: boolean;
  onVerify: () => void; onExpired: () => void;
}) {
  return (
    <div className="py-4">
      {!isFirst && <div className="h-px bg-[#eef2f6] mb-4" />}
      <div className="flex gap-4">
        {/* Thumbnail */}
        <div className="w-[60px] h-[60px] rounded-[8px] bg-[#98a8b8] flex-shrink-0" />

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-[#181c2e] font-bold text-[14px] leading-tight">
              {item.campaign}{" "}
              <span className="text-[#059c6a]">+</span>
            </p>
            <a href="#" className="text-[#6b6e82] text-[13px] underline whitespace-nowrap flex-shrink-0">{item.code}</a>
          </div>

          {/* Points row */}
          <div className="flex items-center gap-3 mb-0.5">
            <span className="text-[#0097b2] font-bold text-[13px]">{item.pts} PTS</span>
            <div className="h-3 w-px bg-[#caccda] rotate-0" />
            <span className="text-[#6b6e82] text-[11px] uppercase">{item.dateIn}</span>
            <span className="text-[#6b6e82] text-[10px]">•</span>
            <span className="text-[#6b6e82] text-[11px]">{item.weightIn}</span>
          </div>

          {/* Kzs row */}
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[#0097b2] font-bold text-[13px]">{item.kzs} Kzs</span>
            <div className="h-3 w-px bg-[#caccda]" />
            <span className="text-[#6b6e82] text-[11px] uppercase">{item.dateOut}</span>
            <span className="text-[#6b6e82] text-[10px]">•</span>
            <span className="text-[#6b6e82] text-[11px]">{item.weightOut}</span>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button onClick={onVerify}
              className="flex-1 h-8 border border-[#a03bb1] rounded-lg text-[#a03bb1] font-bold text-[11px] hover:bg-purple-50 transition-colors">
              Pedir verificação
            </button>
            <button onClick={onExpired}
              className="flex-1 h-8 border border-[#fb4a59] rounded-lg text-[#fb4a59] font-bold text-[11px] bg-[rgba(208,217,225,0.24)] hover:bg-red-50 transition-colors">
              Expirado?
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Delivery placeholder view ────────────────────────────────────────────────

function DeliveryView() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 px-8 py-12 text-center">
      <div className="w-20 h-20 rounded-full bg-[#e8f7fb] flex items-center justify-center">
        <Truck size={40} className="text-[#0097B2]" />
      </div>
      <h2 className="text-[#32343e] text-xl font-bold uppercase">Receber Meu Delivery</h2>
      <p className="text-[#6b6e82] text-sm max-w-xs">
        Acompanhe aqui as suas entregas de recompensas pelo descarte de resíduos recicláveis.
      </p>
      <div className="bg-[#f6f8fa] rounded-2xl p-6 w-full max-w-sm">
        <p className="text-[#aaa] text-sm">Nenhuma entrega pendente.</p>
      </div>
    </div>
  );
}

// ─── Shared UI ────────────────────────────────────────────────────────────────

function CartBadge() {
  return (
    <div className="relative">
      <div className="w-11 h-11 rounded-full bg-[#181c2e] flex items-center justify-center">
        <svg width="18" height="20" viewBox="0 0 20 22" fill="none">
          <path d="M6 2C6 2 4 2 4 4L3 17C3 19 5 20 5 20H15C15 20 17 19 17 17L16 4C16 2 14 2 14 2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1 5H19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 2C8 2 8 1 10 1C12 1 12 2 12 2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#0097B2] flex items-center justify-center">
        <span className="text-white text-xs font-bold">2</span>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-white last:border-0">
      <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center flex-shrink-0">{icon}</div>
      <div className="min-w-0">
        <p className="text-[#646982] text-[10px] uppercase tracking-wide truncate">{label}</p>
        <p className="text-[#181c2e] text-xs font-semibold truncate">{value}</p>
      </div>
    </div>
  );
}

function NavButton({ icon, label, active, onClick, barColor }: {
  icon: React.ReactNode; label: string; active: boolean;
  onClick: () => void; barColor: string;
}) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1">
      <span className={`${active ? "text-[#0097B2]" : "text-[#aaa]"} transition-colors`}>{icon}</span>
      <span className={`text-[10px] font-bold uppercase tracking-wide ${active ? "text-[#0097B2]" : "text-[#aaa]"} transition-colors`}>{label}</span>
      <div className={`h-1 w-16 rounded-full ${active ? barColor : "bg-[#d0d9e1]"} transition-colors`} />
    </button>
  );
}

function Modal({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-[#aaa] hover:text-[#32343e] transition-colors">
          <X size={20} />
        </button>
        {children}
      </div>
    </div>
  );
}
