/* @ds-bundle: {"format":3,"namespace":"FluxLocatifDesignSystem_0e4833","components":[],"sourceHashes":{"ui_kits/_shared/FL.jsx":"c132875ec44b","ui_kits/crm/CRMDashboard.jsx":"d42800478b44","ui_kits/website/WebHero.jsx":"56c2becd6a50","ui_kits/website/WebSections.jsx":"e56726aeec91"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.FluxLocatifDesignSystem_0e4833 = window.FluxLocatifDesignSystem_0e4833 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/_shared/FL.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Shared FluxLocatif components (loaded globally)
const FL = {
  Mark: ({
    size = 34
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: size * 0.3,
      background: 'linear-gradient(135deg,#3b82f6,#2563eb)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontFamily: 'Inter',
      fontWeight: 600,
      fontSize: size * 0.38,
      boxShadow: '0 10px 22px rgba(59,130,246,.22)'
    }
  }, "FL"),
  Eyebrow: ({
    children,
    tone = 'blue'
  }) => /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: 'Inter',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      color: tone === 'blue' ? '#3b82f6' : '#60a5fa'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 9999,
      background: 'currentColor'
    }
  }), children),
  Button: ({
    variant = 'primary',
    children,
    size = 'md',
    ...p
  }) => {
    const h = size === 'lg' ? 56 : size === 'sm' ? 40 : 48;
    const styles = {
      primary: {
        background: 'linear-gradient(90deg,#3b82f6,#2563eb)',
        color: '#fff',
        border: 0,
        boxShadow: '0 12px 30px rgba(59,130,246,.24)'
      },
      outline: {
        background: 'rgba(255,255,255,.92)',
        color: '#334155',
        border: '1px solid #e2e8f0',
        boxShadow: '0 10px 26px rgba(15,23,42,.05)'
      },
      dark: {
        background: 'rgba(255,255,255,.05)',
        color: '#fff',
        border: '1px solid rgba(255,255,255,.1)'
      }
    }[variant];
    return /*#__PURE__*/React.createElement("button", _extends({}, p, {
      style: {
        height: h,
        padding: `0 ${size === 'lg' ? 32 : 24}px`,
        borderRadius: 9999,
        fontFamily: 'Inter',
        fontWeight: 600,
        fontSize: size === 'lg' ? 16 : 15,
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        transition: 'all .3s cubic-bezier(.22,1,.36,1)',
        ...styles
      }
    }), children);
  },
  IconChip: ({
    children,
    size = 44
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: size * 0.32,
      border: '1px solid #dbeafe',
      background: '#fbfcff',
      color: '#3b82f6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 1px 2px rgba(15,23,42,.04)'
    }
  }, children),
  Capsule: ({
    children,
    tone = 'blue',
    style = {}
  }) => {
    const tones = {
      blue: {
        b: '#dbeafe',
        bg: '#eff6ff',
        c: '#2563eb'
      },
      ok: {
        b: '#d1fae5',
        bg: '#ecfdf5',
        c: '#059669'
      },
      warn: {
        b: '#fef3c7',
        bg: '#fffbeb',
        c: '#b45309'
      },
      bad: {
        b: '#fecaca',
        bg: '#fef2f2',
        c: '#b91c1c'
      },
      neu: {
        b: '#e2e8f0',
        bg: '#f8fafc',
        c: '#334155'
      }
    }[tone];
    return /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        height: 26,
        padding: '0 11px',
        borderRadius: 9999,
        fontFamily: 'Inter',
        fontSize: 11,
        fontWeight: 600,
        border: `1px solid ${tones.b}`,
        background: tones.bg,
        color: tones.c,
        ...style
      }
    }, children);
  }
};
Object.assign(window, {
  FL
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/_shared/FL.jsx", error: String((e && e.message) || e) }); }

// ui_kits/crm/CRMDashboard.jsx
try { (() => {
// CRM / Pipeline dashboard for FluxLocatif

const CRMSidebar = ({
  active = 'Candidats'
}) => /*#__PURE__*/React.createElement("aside", {
  style: {
    width: 240,
    background: '#fbfcff',
    borderRight: '1px solid #f1f5f9',
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: 24
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 10
  }
}, /*#__PURE__*/React.createElement(FL.Mark, {
  size: 32
}), /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Inter',
    fontSize: 15,
    fontWeight: 600,
    color: '#0f172a',
    letterSpacing: '-0.02em'
  }
}, "FluxLocatif")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.2em',
    color: '#94a3b8',
    textTransform: 'uppercase',
    marginBottom: 10,
    padding: '0 10px'
  }
}, "Pipeline"), [{
  n: 'Tableau de bord',
  i: 'home'
}, {
  n: 'Demandes',
  i: 'inbox',
  c: '18'
}, {
  n: 'Candidats',
  i: 'users-2',
  c: '42'
}, {
  n: 'Pipeline',
  i: 'route'
}, {
  n: 'Visites',
  i: 'calendar',
  c: '7'
}].map(it => /*#__PURE__*/React.createElement("div", {
  key: it.n,
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '9px 10px',
    borderRadius: 10,
    background: it.n === active ? '#eff6ff' : 'transparent',
    color: it.n === active ? '#2563eb' : '#64748b',
    fontFamily: 'Inter',
    fontSize: 13,
    fontWeight: it.n === active ? 600 : 500,
    marginBottom: 2,
    cursor: 'pointer'
  }
}, /*#__PURE__*/React.createElement("i", {
  "data-lucide": it.i,
  style: {
    width: 16,
    height: 16
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    flex: 1
  }
}, it.n), it.c && /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 11,
    color: it.n === active ? '#2563eb' : '#94a3b8',
    fontFamily: 'Geist Mono',
    fontWeight: 600
  }
}, it.c)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.2em',
    color: '#94a3b8',
    textTransform: 'uppercase',
    marginBottom: 10,
    padding: '0 10px'
  }
}, "Ressources"), [{
  n: 'Propriétés',
  i: 'building-2'
}, {
  n: 'Propriétaires',
  i: 'users-2'
}, {
  n: 'Documents',
  i: 'layers-3'
}].map(it => /*#__PURE__*/React.createElement("div", {
  key: it.n,
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '9px 10px',
    borderRadius: 10,
    color: '#64748b',
    fontFamily: 'Inter',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer'
  }
}, /*#__PURE__*/React.createElement("i", {
  "data-lucide": it.i,
  style: {
    width: 16,
    height: 16
  }
}), it.n))), /*#__PURE__*/React.createElement("div", {
  style: {
    marginTop: 'auto',
    padding: 14,
    border: '1px solid #e2e8f0',
    borderRadius: 14,
    background: '#fff',
    display: 'flex',
    alignItems: 'center',
    gap: 10
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 32,
    height: 32,
    borderRadius: 9999,
    background: 'linear-gradient(135deg,#3b82f6,#2563eb)',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: 600
  }
}, "AT"), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: 600,
    color: '#0f172a'
  }
}, "Anthony T."), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 10,
    color: '#94a3b8'
  }
}, "Propri\xE9taire")), /*#__PURE__*/React.createElement("i", {
  "data-lucide": "settings",
  style: {
    width: 14,
    height: 14,
    color: '#94a3b8'
  }
})));
const CRMTopbar = () => /*#__PURE__*/React.createElement("div", {
  style: {
    height: 64,
    padding: '0 28px',
    borderBottom: '1px solid #f1f5f9',
    display: 'flex',
    alignItems: 'center',
    gap: 20,
    background: '#fff'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    maxWidth: 480,
    padding: '9px 14px',
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 10
  }
}, /*#__PURE__*/React.createElement("i", {
  "data-lucide": "search",
  style: {
    width: 15,
    height: 15,
    color: '#94a3b8'
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: '#94a3b8'
  }
}, "Rechercher un candidat, une demande\u2026")), /*#__PURE__*/React.createElement(FL.Capsule, {
  tone: "ok"
}, /*#__PURE__*/React.createElement("i", {
  "data-lucide": "check-circle-2",
  style: {
    width: 12,
    height: 12
  }
}), "Bo\xEEtes synchronis\xE9es"), /*#__PURE__*/React.createElement("div", {
  style: {
    width: 36,
    height: 36,
    borderRadius: 10,
    border: '1px solid #e2e8f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative'
  }
}, /*#__PURE__*/React.createElement("i", {
  "data-lucide": "bell",
  style: {
    width: 15,
    height: 15,
    color: '#64748b'
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    position: 'absolute',
    top: 6,
    right: 7,
    width: 7,
    height: 7,
    borderRadius: 9999,
    background: '#ef4444',
    border: '1.5px solid #fff'
  }
})), /*#__PURE__*/React.createElement(FL.Button, {
  size: "sm"
}, /*#__PURE__*/React.createElement("i", {
  "data-lucide": "plus",
  style: {
    width: 14,
    height: 14
  }
}), "Nouvelle demande"));
const KPI = ({
  label,
  value,
  delta,
  tone,
  icon
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    border: '1px solid #f1f5f9',
    borderRadius: 16,
    padding: 18,
    background: '#fff',
    boxShadow: '0 1px 2px rgba(15,23,42,.03)'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: 500,
    color: '#64748b'
  }
}, label), /*#__PURE__*/React.createElement(FL.IconChip, {
  size: 32
}, /*#__PURE__*/React.createElement("i", {
  "data-lucide": icon,
  style: {
    width: 14,
    height: 14
  }
}))), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Geist,Inter',
    fontSize: 32,
    fontWeight: 500,
    color: '#020617',
    letterSpacing: '-0.035em',
    marginTop: 12,
    lineHeight: 1
  }
}, value), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    marginTop: 10
  }
}, /*#__PURE__*/React.createElement(FL.Capsule, {
  tone: tone
}, /*#__PURE__*/React.createElement("i", {
  "data-lucide": "trending-up",
  style: {
    width: 10,
    height: 10
  }
}), delta), /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Inter',
    fontSize: 11,
    color: '#94a3b8'
  }
}, "vs 7 derniers jours")));
const PipelineColumn = ({
  title,
  count,
  tone,
  cards
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    background: '#fbfcff',
    border: '1px solid #f1f5f9',
    borderRadius: 16,
    padding: 12,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    minHeight: 400
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '4px 6px'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 8
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    width: 8,
    height: 8,
    borderRadius: 9999,
    background: {
      blue: '#3b82f6',
      warn: '#f59e0b',
      ok: '#10b981',
      neu: '#94a3b8'
    }[tone]
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: 600,
    color: '#0f172a'
  }
}, title)), /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Geist Mono',
    fontSize: 11,
    color: '#64748b',
    fontWeight: 600
  }
}, count)), cards.map((c, i) => /*#__PURE__*/React.createElement("div", {
  key: i,
  style: {
    background: '#fff',
    border: '1px solid #e2e8f0',
    borderRadius: 12,
    padding: 12,
    boxShadow: '0 1px 2px rgba(15,23,42,.04)',
    cursor: 'grab'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 9,
    marginBottom: 8
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 28,
    height: 28,
    borderRadius: 9999,
    background: '#f1f5f9',
    color: '#64748b',
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
}, c.i), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: 600,
    color: '#0f172a',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  }
}, c.n), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 10,
    color: '#94a3b8'
  }
}, c.p))), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 11,
    color: '#64748b',
    marginBottom: 10,
    lineHeight: 1.45
  }
}, c.d), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  }
}, c.b && /*#__PURE__*/React.createElement(FL.Capsule, {
  tone: c.bt || 'blue',
  style: {
    height: 22,
    fontSize: 10,
    padding: '0 9px'
  }
}, c.b), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    color: '#94a3b8'
  }
}, /*#__PURE__*/React.createElement("i", {
  "data-lucide": "message-square-more",
  style: {
    width: 11,
    height: 11
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Geist Mono',
    fontSize: 10
  }
}, c.m))))));
const CRMDashboard = () => /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    padding: 28,
    background: '#fff',
    overflow: 'auto'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 24
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(FL.Eyebrow, null, "Tableau de bord"), /*#__PURE__*/React.createElement("h1", {
  style: {
    fontFamily: 'Geist,Inter',
    fontSize: 30,
    fontWeight: 500,
    letterSpacing: '-0.035em',
    color: '#020617',
    margin: '8px 0 4px'
  }
}, "Bonjour Anthony \uD83D\uDC4B"), /*#__PURE__*/React.createElement("p", {
  style: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: '#64748b',
    margin: 0
  }
}, "Voici o\xF9 en sont vos dossiers cette semaine.")), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 8
  }
}, /*#__PURE__*/React.createElement(FL.Button, {
  variant: "outline",
  size: "sm"
}, /*#__PURE__*/React.createElement("i", {
  "data-lucide": "filter",
  style: {
    width: 13,
    height: 13
  }
}), "Filtres"), /*#__PURE__*/React.createElement(FL.Button, {
  variant: "outline",
  size: "sm"
}, "7 derniers jours", /*#__PURE__*/React.createElement("i", {
  "data-lucide": "arrow-right",
  style: {
    width: 13,
    height: 13
  }
})))), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4,1fr)',
    gap: 14,
    marginBottom: 28
  }
}, /*#__PURE__*/React.createElement(KPI, {
  label: "Demandes entrantes",
  value: "18",
  delta: "+24%",
  tone: "ok",
  icon: "inbox"
}), /*#__PURE__*/React.createElement(KPI, {
  label: "Pr\xE9qualifi\xE9s",
  value: "9",
  delta: "+12%",
  tone: "ok",
  icon: "clipboard-check"
}), /*#__PURE__*/React.createElement(KPI, {
  label: "Visites planifi\xE9es",
  value: "7",
  delta: "+3",
  tone: "blue",
  icon: "calendar"
}), /*#__PURE__*/React.createElement(KPI, {
  label: "Baux sign\xE9s",
  value: "4",
  delta: "+2",
  tone: "ok",
  icon: "badge-check"
})), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14
  }
}, /*#__PURE__*/React.createElement("h2", {
  style: {
    fontFamily: 'Geist,Inter',
    fontSize: 18,
    fontWeight: 500,
    letterSpacing: '-0.02em',
    color: '#0f172a',
    margin: 0
  }
}, "Pipeline \u2014 Plateau Mont-Royal, 3\xBD"), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 4,
    padding: 3,
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 10
  }
}, ['Kanban', 'Liste', 'Calendrier'].map((t, i) => /*#__PURE__*/React.createElement("button", {
  key: t,
  style: {
    height: 28,
    padding: '0 12px',
    borderRadius: 8,
    border: 0,
    background: i === 0 ? '#fff' : 'transparent',
    color: i === 0 ? '#0f172a' : '#64748b',
    fontFamily: 'Inter',
    fontSize: 11,
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: i === 0 ? '0 1px 2px rgba(15,23,42,.06)' : 'none'
  }
}, t)))), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4,1fr)',
    gap: 14
  }
}, /*#__PURE__*/React.createElement(PipelineColumn, {
  title: "Entrantes",
  count: "18",
  tone: "blue",
  cards: [{
    n: 'Marie-Ève Côté',
    p: 'Via Kijiji · il y a 2h',
    d: '« Bonjour, est-ce que le 3½ est toujours disponible pour le 1er juillet? »',
    i: 'MÈ',
    b: 'Nouveau',
    bt: 'blue',
    m: '3'
  }, {
    n: 'Alexandre Roy',
    p: 'Via courriel · il y a 4h',
    d: 'Demande de visite pour cette semaine si possible.',
    i: 'AR',
    b: 'À répondre',
    bt: 'warn',
    m: '1'
  }, {
    n: 'Sophie L.',
    p: 'Via Facebook · hier',
    d: 'Couple, pas d\u2019animaux, emménagement août.',
    i: 'SL',
    m: '2'
  }]
}), /*#__PURE__*/React.createElement(PipelineColumn, {
  title: "Pr\xE9qualif.",
  count: "9",
  tone: "warn",
  cards: [{
    n: 'Jean-Philippe Tremblay',
    p: 'Revenus OK · référ. envoyées',
    d: '94% match. Attend retour de 2 références.',
    i: 'JP',
    b: '94% match',
    bt: 'ok',
    m: '6'
  }, {
    n: 'Karine Dubois',
    p: 'En attente docs',
    d: 'Preuve de revenus demandée lundi.',
    i: 'KD',
    b: 'Relance',
    bt: 'warn',
    m: '4'
  }]
}), /*#__PURE__*/React.createElement(PipelineColumn, {
  title: "Visite pr\xE9vue",
  count: "7",
  tone: "blue",
  cards: [{
    n: 'Mathieu & Amélie',
    p: 'Visite jeudi 17h',
    d: 'Confirmé. Envoyer adresse + code porte mercredi.',
    i: 'MA',
    b: 'Jeudi 17h',
    bt: 'blue',
    m: '5'
  }, {
    n: 'Léa Bergeron',
    p: 'Visite samedi 11h',
    d: 'Première visite. Enverra son dossier après.',
    i: 'LB',
    b: 'Sam. 11h',
    bt: 'blue',
    m: '2'
  }]
}), /*#__PURE__*/React.createElement(PipelineColumn, {
  title: "Bail sign\xE9",
  count: "4",
  tone: "ok",
  cards: [{
    n: 'Nicolas Pérez',
    p: 'Signé le 12 avril',
    d: 'Emménagement 1er juillet. Premier mois versé.',
    i: 'NP',
    b: 'Complété',
    bt: 'ok',
    m: '9'
  }, {
    n: 'Famille Gauthier',
    p: 'Signé le 9 avril',
    d: 'Dossier fermé. Dépôt en main.',
    i: 'FG',
    b: 'Complété',
    bt: 'ok',
    m: '12'
  }]
})));
Object.assign(window, {
  CRMSidebar,
  CRMTopbar,
  CRMDashboard,
  KPI,
  PipelineColumn
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/crm/CRMDashboard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/WebHero.jsx
try { (() => {
// FluxLocatif — Editorial redesign (v2)
// Direction: Quebec-editorial, newsprint-inspired. Big serif display type,
// ruled dividers, numbered sections, no gradients, no glass, no blur blobs.
// Palette: off-white paper, deep ink, one accent blue used sparingly.

const EditorialNav = () => /*#__PURE__*/React.createElement("header", {
  style: {
    borderBottom: '1px solid #0f172a',
    background: '#faf8f3',
    position: 'sticky',
    top: 0,
    zIndex: 50
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 1280,
    margin: '0 auto',
    padding: '14px 40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 14
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 34,
    height: 34,
    border: '1.5px solid #0f172a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Fraunces,Georgia,serif',
    fontWeight: 500,
    fontStyle: 'italic',
    fontSize: 18,
    color: '#0f172a'
  }
}, "F"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Fraunces,Georgia,serif',
    fontSize: 22,
    fontWeight: 400,
    letterSpacing: '-0.02em',
    color: '#0f172a'
  }
}, "Flux", /*#__PURE__*/React.createElement("span", {
  style: {
    fontStyle: 'italic',
    fontWeight: 400
  }
}, "Locatif"))), /*#__PURE__*/React.createElement("nav", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 36
  }
}, [['01', 'Services'], ['02', 'Méthode'], ['03', 'Tarifs'], ['04', 'Contact']].map(([n, l]) => /*#__PURE__*/React.createElement("a", {
  key: l,
  href: "#",
  style: {
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: 500,
    color: '#0f172a',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'baseline',
    gap: 6,
    letterSpacing: '-0.01em'
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    color: '#94a3b8'
  }
}, n), l))), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 16
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    color: '#64748b',
    letterSpacing: '0.15em'
  }
}, "FR / ", /*#__PURE__*/React.createElement("span", {
  style: {
    color: '#cbd5e1'
  }
}, "EN")), /*#__PURE__*/React.createElement("button", {
  style: {
    height: 40,
    padding: '0 20px',
    borderRadius: 0,
    background: '#0f172a',
    color: '#faf8f3',
    border: 0,
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: 500,
    cursor: 'pointer',
    letterSpacing: '0.02em'
  }
}, "R\xE9server un appel \u2192"))));
const EditorialHero = () => /*#__PURE__*/React.createElement("section", {
  style: {
    background: '#faf8f3',
    borderBottom: '1px solid #0f172a',
    position: 'relative'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 1280,
    margin: '0 auto',
    padding: '20px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    borderBottom: '1px solid rgba(15,23,42,.12)'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 28,
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    color: '#64748b',
    letterSpacing: '0.18em',
    textTransform: 'uppercase'
  }
}, /*#__PURE__*/React.createElement("span", null, "Vol. 01"), /*#__PURE__*/React.createElement("span", null, "Printemps 2026"), /*#__PURE__*/React.createElement("span", null, "Montr\xE9al, QC")), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    color: '#64748b',
    letterSpacing: '0.18em',
    textTransform: 'uppercase'
  }
}, "Un service sign\xE9 FluxLocatif")), /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 1280,
    margin: '0 auto',
    padding: '80px 40px 100px',
    display: 'grid',
    gridTemplateColumns: 'minmax(0,1fr) 380px',
    gap: 64,
    alignItems: 'end'
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 11,
    color: '#2563eb',
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    marginBottom: 28,
    display: 'flex',
    alignItems: 'center',
    gap: 12
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    width: 28,
    height: 1,
    background: '#2563eb'
  }
}), "\u2116 001 \u2014 Service locatif externalis\xE9"), /*#__PURE__*/React.createElement("h1", {
  style: {
    fontFamily: 'Fraunces,Georgia,serif',
    fontWeight: 400,
    fontSize: 'clamp(64px,8.5vw,128px)',
    lineHeight: 0.92,
    letterSpacing: '-0.04em',
    color: '#0f172a',
    margin: 0,
    textWrap: 'balance'
  }
}, "On r\xE9pond,", /*#__PURE__*/React.createElement("br", null), "on trie,", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
  style: {
    fontStyle: 'italic',
    fontWeight: 300
  }
}, "on structure.")), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 20,
    marginTop: 48
  }
}, /*#__PURE__*/React.createElement("button", {
  style: {
    height: 56,
    padding: '0 32px',
    borderRadius: 0,
    background: '#0f172a',
    color: '#faf8f3',
    border: 0,
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    letterSpacing: '0.01em',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 12
  }
}, "D\xE9marrer le service ", /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 12
  }
}, "\u2192")), /*#__PURE__*/React.createElement("button", {
  style: {
    height: 56,
    padding: '0 4px',
    background: 'transparent',
    color: '#0f172a',
    border: 0,
    borderBottom: '1.5px solid #0f172a',
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    borderRadius: 0
  }
}, "Voir la m\xE9thode"))), /*#__PURE__*/React.createElement("aside", {
  style: {
    borderLeft: '1px solid rgba(15,23,42,.2)',
    paddingLeft: 32
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    color: '#64748b',
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    marginBottom: 18
  }
}, "En bref"), /*#__PURE__*/React.createElement("p", {
  style: {
    fontFamily: 'Fraunces,Georgia,serif',
    fontSize: 20,
    lineHeight: 1.5,
    color: '#0f172a',
    margin: 0,
    fontWeight: 400
  }
}, "Moins de temps perdu sur les messages. Plus de clart\xE9 dans le traitement des ", /*#__PURE__*/React.createElement("span", {
  style: {
    fontStyle: 'italic'
  }
}, "dossiers"), "."), /*#__PURE__*/React.createElement("div", {
  style: {
    marginTop: 28,
    paddingTop: 20,
    borderTop: '1px solid rgba(15,23,42,.12)',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 20
  }
}, [['<24h', 'Délai moyen de réponse'], ['97%', 'Dossiers préqualifiés']].map(([v, l]) => /*#__PURE__*/React.createElement("div", {
  key: l
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Fraunces,Georgia,serif',
    fontSize: 36,
    fontWeight: 400,
    color: '#0f172a',
    letterSpacing: '-0.03em',
    lineHeight: 1
  }
}, v), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 11,
    color: '#64748b',
    marginTop: 6,
    lineHeight: 1.4
  }
}, l)))))));

// Marquee-style running text
const TickerStrip = () => /*#__PURE__*/React.createElement("div", {
  style: {
    background: '#0f172a',
    color: '#faf8f3',
    borderBottom: '1px solid #0f172a',
    overflow: 'hidden',
    padding: '14px 0'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 48,
    whiteSpace: 'nowrap',
    animation: 'tick 40s linear infinite',
    fontFamily: 'Geist Mono,monospace',
    fontSize: 11,
    letterSpacing: '0.22em',
    textTransform: 'uppercase'
  }
}, Array.from({
  length: 2
}).map((_, i) => /*#__PURE__*/React.createElement(React.Fragment, {
  key: i
}, ['Réponses en moins de 24h', 'Bilingue FR · EN', 'Vérifications de dossier', 'Visites coordonnées', 'Pipeline structuré', 'Propriétaires du Québec', '~50% du prix d\u2019une agence'].map((t, j) => /*#__PURE__*/React.createElement(React.Fragment, {
  key: j
}, /*#__PURE__*/React.createElement("span", null, t), /*#__PURE__*/React.createElement("span", {
  style: {
    color: '#2563eb'
  }
}, "\u2726")))))), /*#__PURE__*/React.createElement("style", null, `@keyframes tick{from{transform:translateX(0)}to{transform:translateX(-50%)}}`));
Object.assign(window, {
  EditorialNav,
  EditorialHero,
  TickerStrip
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/WebHero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/WebSections.jsx
try { (() => {
// FluxLocatif editorial sections (v2)

const NumberedServices = () => {
  const items = [{
    n: '01',
    t: 'Réponse aux demandes',
    d: 'On répond à chaque message entrant en moins de 24h, en français ou en anglais. Aucun candidat qui attend, aucun message oublié dans une boîte de réception qui déborde.',
    meta: 'Inbound'
  }, {
    n: '02',
    t: 'Préqualification',
    d: 'Chaque candidat passe par une grille de critères que vous définissez avec nous. Revenus, historique, compatibilité — on filtre avant de vous déranger.',
    meta: 'Screening'
  }, {
    n: '03',
    t: 'Pipeline structuré',
    d: 'Un seul tableau de bord pour voir où en est chaque dossier, en temps réel. Fini les fils de discussion éparpillés entre Kijiji, Facebook, et votre boîte courriel.',
    meta: 'Organisation'
  }, {
    n: '04',
    t: 'Vérifications complètes',
    d: 'Revenus, références d\u2019emploi, anciens propriétaires, dossier de crédit. On fait les vérifs et on vous transfère un dossier propre, prêt à décider.',
    meta: 'Due diligence'
  }, {
    n: '05',
    t: 'Visites coordonnées',
    d: 'On planifie les visites dans votre calendrier, sans friction. Vous n\u2019intervenez qu\u2019au moment de la visite elle-même.',
    meta: 'Agenda'
  }, {
    n: '06',
    t: 'Dossier remis',
    d: 'À la fin du processus, vous recevez un dossier complet du candidat retenu. La décision finale est toujours la vôtre — on ne signe jamais à votre place.',
    meta: 'Handoff'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: '#faf8f3',
      borderBottom: '1px solid #0f172a'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '40px 40px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      borderBottom: '1px solid rgba(15,23,42,.2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Geist Mono,monospace',
      fontSize: 10,
      color: '#64748b',
      letterSpacing: '0.22em',
      textTransform: 'uppercase'
    }
  }, "Section II \u2014 La m\xE9thode"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Fraunces,Georgia,serif',
      fontSize: 16,
      fontStyle: 'italic',
      color: '#64748b'
    }
  }, "Six \xE9tapes, une seule \xE9quipe.")), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '80px 40px 40px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'Fraunces,Georgia,serif',
      fontSize: 72,
      fontWeight: 400,
      letterSpacing: '-0.035em',
      lineHeight: 1,
      color: '#0f172a',
      margin: '0 0 64px',
      maxWidth: 780
    }
  }, "Un service locatif ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontStyle: 'italic',
      fontWeight: 300
    }
  }, "structur\xE9"), " de A \xE0 Z.")), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '0 40px 80px'
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("article", {
    key: it.n,
    style: {
      display: 'grid',
      gridTemplateColumns: '120px 240px 1fr 140px',
      gap: 40,
      padding: '36px 0',
      borderTop: '1px solid rgba(15,23,42,.2)',
      alignItems: 'baseline',
      ...(i === items.length - 1 ? {
        borderBottom: '1px solid rgba(15,23,42,.2)'
      } : {})
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Fraunces,Georgia,serif',
      fontSize: 64,
      fontWeight: 300,
      color: '#0f172a',
      letterSpacing: '-0.04em',
      lineHeight: 0.9
    }
  }, it.n), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'Fraunces,Georgia,serif',
      fontSize: 28,
      fontWeight: 400,
      letterSpacing: '-0.02em',
      color: '#0f172a',
      margin: 0,
      lineHeight: 1.15
    }
  }, it.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'Inter',
      fontSize: 15,
      lineHeight: 1.6,
      color: '#334155',
      margin: 0,
      maxWidth: 560
    }
  }, it.d), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Geist Mono,monospace',
      fontSize: 10,
      color: '#2563eb',
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      textAlign: 'right'
    }
  }, "\u2014 ", it.meta)))));
};
const PullQuote = () => /*#__PURE__*/React.createElement("section", {
  style: {
    background: '#0f172a',
    color: '#faf8f3',
    borderBottom: '1px solid #0f172a',
    padding: '120px 40px',
    position: 'relative'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 1060,
    margin: '0 auto',
    textAlign: 'center'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Fraunces,Georgia,serif',
    fontSize: 180,
    lineHeight: 0.6,
    color: '#2563eb',
    marginBottom: 20
  }
}, "\u201C"), /*#__PURE__*/React.createElement("blockquote", {
  style: {
    fontFamily: 'Fraunces,Georgia,serif',
    fontSize: 'clamp(32px,4.5vw,56px)',
    fontWeight: 300,
    lineHeight: 1.15,
    letterSpacing: '-0.025em',
    margin: 0,
    textWrap: 'balance'
  }
}, "Avant FluxLocatif, je passais mes soir\xE9es \xE0 r\xE9pondre \xE0 des messages. Maintenant, je re\xE7ois ", /*#__PURE__*/React.createElement("span", {
  style: {
    fontStyle: 'italic'
  }
}, "trois dossiers complets"), " et je choisis."), /*#__PURE__*/React.createElement("div", {
  style: {
    marginTop: 48,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 16,
    paddingTop: 20,
    borderTop: '1px solid rgba(250,248,243,.2)'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 44,
    height: 44,
    borderRadius: 9999,
    background: '#334155',
    border: '1px solid rgba(250,248,243,.2)'
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    textAlign: 'left'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 13,
    fontWeight: 500
  }
}, "Catherine L."), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    color: '#94a3b8',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    marginTop: 4
  }
}, "Propri\xE9taire \u2014 4 immeubles \xB7 Plateau")))));
const PricingStrip = () => /*#__PURE__*/React.createElement("section", {
  style: {
    background: '#faf8f3',
    borderBottom: '1px solid #0f172a'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 1280,
    margin: '0 auto',
    padding: '40px 40px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    borderBottom: '1px solid rgba(15,23,42,.2)'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    color: '#64748b',
    letterSpacing: '0.22em',
    textTransform: 'uppercase'
  }
}, "Section III \u2014 Tarifs"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Fraunces,Georgia,serif',
    fontSize: 16,
    fontStyle: 'italic',
    color: '#64748b'
  }
}, "Sans contrat d\\u2019un an, sans surprise.")), /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 1280,
    margin: '0 auto',
    padding: '80px 40px',
    display: 'grid',
    gridTemplateColumns: 'repeat(3,1fr)',
    gap: 0,
    borderBottom: '1px solid rgba(15,23,42,.2)'
  }
}, [{
  n: 'Forfait Unité',
  p: '349$',
  u: 'par placement',
  d: 'Pour un propriétaire avec une ou deux unités à louer par année.',
  f: ['Réponses 24/7', 'Préqualif. + vérifs', 'Dossier remis']
}, {
  n: 'Forfait Portfolio',
  p: '249$',
  u: 'par placement',
  d: 'Pour les propriétaires actifs avec 3 unités ou plus par année.',
  f: ['Tout du forfait Unité', 'Pipeline dédié', 'Rapport mensuel'],
  featured: true
}, {
  n: 'Sur mesure',
  p: '—',
  u: 'propriétés multiples',
  d: 'Pour les sociétés de gestion et les investisseurs institutionnels.',
  f: ['Entente annuelle', 'Intégration CRM', 'Responsable dédié']
}].map((t, i) => /*#__PURE__*/React.createElement("div", {
  key: t.n,
  style: {
    padding: '40px 32px',
    borderRight: i < 2 ? '1px solid rgba(15,23,42,.2)' : 'none',
    background: t.featured ? '#0f172a' : 'transparent',
    color: t.featured ? '#faf8f3' : '#0f172a',
    position: 'relative'
  }
}, t.featured && /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    top: 16,
    right: 16,
    fontFamily: 'Geist Mono,monospace',
    fontSize: 9,
    color: '#60a5fa',
    letterSpacing: '0.22em',
    textTransform: 'uppercase'
  }
}, "\u2605 Populaire"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: t.featured ? '#94a3b8' : '#64748b'
  }
}, t.n), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Fraunces,Georgia,serif',
    fontSize: 72,
    fontWeight: 300,
    letterSpacing: '-0.04em',
    lineHeight: 1,
    marginTop: 20
  }
}, t.p), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: t.featured ? '#94a3b8' : '#64748b',
    marginTop: 6
  }
}, t.u), /*#__PURE__*/React.createElement("p", {
  style: {
    fontFamily: 'Inter',
    fontSize: 13,
    lineHeight: 1.55,
    color: t.featured ? 'rgba(250,248,243,.8)' : '#334155',
    marginTop: 24
  }
}, t.d), /*#__PURE__*/React.createElement("div", {
  style: {
    marginTop: 32,
    paddingTop: 20,
    borderTop: `1px solid ${t.featured ? 'rgba(250,248,243,.15)' : 'rgba(15,23,42,.12)'}`
  }
}, t.f.map(f => /*#__PURE__*/React.createElement("div", {
  key: f,
  style: {
    fontFamily: 'Inter',
    fontSize: 13,
    padding: '8px 0',
    display: 'flex',
    alignItems: 'center',
    gap: 10
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 11,
    color: t.featured ? '#60a5fa' : '#2563eb'
  }
}, "+"), f))), /*#__PURE__*/React.createElement("button", {
  style: {
    marginTop: 28,
    height: 44,
    padding: '0 20px',
    background: t.featured ? '#faf8f3' : '#0f172a',
    color: t.featured ? '#0f172a' : '#faf8f3',
    border: 0,
    borderRadius: 0,
    fontFamily: 'Inter',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    width: '100%'
  }
}, "Choisir ce forfait \u2192")))));
const EditorialCTA = () => /*#__PURE__*/React.createElement("section", {
  style: {
    background: '#faf8f3',
    borderBottom: '1px solid #0f172a'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 1280,
    margin: '0 auto',
    padding: '120px 40px',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 80,
    alignItems: 'center'
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    color: '#2563eb',
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    marginBottom: 24
  }
}, "\u2014 Prochaine \xE9tape"), /*#__PURE__*/React.createElement("h2", {
  style: {
    fontFamily: 'Fraunces,Georgia,serif',
    fontSize: 'clamp(48px,5.5vw,84px)',
    fontWeight: 400,
    letterSpacing: '-0.035em',
    lineHeight: 1,
    color: '#0f172a',
    margin: 0,
    textWrap: 'balance'
  }
}, "Vingt minutes, ", /*#__PURE__*/React.createElement("span", {
  style: {
    fontStyle: 'italic',
    fontWeight: 300
  }
}, "et on d\xE9cide ensemble"), ".")), /*#__PURE__*/React.createElement("div", {
  style: {
    borderLeft: '1px solid rgba(15,23,42,.2)',
    paddingLeft: 40
  }
}, /*#__PURE__*/React.createElement("p", {
  style: {
    fontFamily: 'Inter',
    fontSize: 16,
    lineHeight: 1.65,
    color: '#334155',
    margin: 0
  }
}, "On discute de votre portefeuille, de vos crit\xE8res, de votre d\xE9lai. Si \xE7a clique, on d\xE9marre le mois prochain. Sinon, vous repartez avec des id\xE9es \u2014 et aucune obligation."), /*#__PURE__*/React.createElement("div", {
  style: {
    marginTop: 36,
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  }
}, /*#__PURE__*/React.createElement("button", {
  style: {
    height: 60,
    padding: '0 28px',
    background: '#0f172a',
    color: '#faf8f3',
    border: 0,
    borderRadius: 0,
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  }
}, /*#__PURE__*/React.createElement("span", null, "R\xE9server un appel de 20 minutes"), /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 12
  }
}, "\u2192")), /*#__PURE__*/React.createElement("button", {
  style: {
    height: 60,
    padding: '0 28px',
    background: 'transparent',
    color: '#0f172a',
    border: '1px solid #0f172a',
    borderRadius: 0,
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  }
}, /*#__PURE__*/React.createElement("span", null, "\xC9crire \xE0 bonjour@fluxlocatif.ca"), /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 12
  }
}, "\u2192"))))));
const EditorialFooter = () => /*#__PURE__*/React.createElement("footer", {
  style: {
    background: '#0f172a',
    color: '#faf8f3',
    padding: '60px 40px 40px'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 1280,
    margin: '0 auto'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingBottom: 48,
    borderBottom: '1px solid rgba(250,248,243,.15)'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Fraunces,Georgia,serif',
    fontSize: 'clamp(56px,8vw,128px)',
    fontWeight: 400,
    letterSpacing: '-0.04em',
    lineHeight: 0.9
  }
}, "Flux", /*#__PURE__*/React.createElement("span", {
  style: {
    fontStyle: 'italic',
    fontWeight: 300
  }
}, "Locatif")), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    color: '#94a3b8',
    letterSpacing: '0.22em',
    textTransform: 'uppercase'
  }
}, "Est. 2024 \u2014 Montr\xE9al")), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr 1fr',
    gap: 40,
    padding: '40px 0'
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    color: '#94a3b8',
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    marginBottom: 14
  }
}, "Contact"), /*#__PURE__*/React.createElement("p", {
  style: {
    fontFamily: 'Fraunces,Georgia,serif',
    fontSize: 22,
    lineHeight: 1.4,
    margin: 0,
    fontWeight: 400
  }
}, "bonjour@fluxlocatif.ca", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
  style: {
    fontStyle: 'italic',
    fontSize: 18,
    color: '#94a3b8'
  }
}, "+1 (514) 000-0000"))), [{
  t: 'Services',
  l: ['Réponses', 'Préqualification', 'Vérifications', 'Visites']
}, {
  t: 'Entreprise',
  l: ['À propos', 'Méthode', 'Tarifs', 'FAQ']
}, {
  t: 'Légal',
  l: ['Confidentialité', 'Conditions', 'Cookies']
}].map(c => /*#__PURE__*/React.createElement("div", {
  key: c.t
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    color: '#94a3b8',
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    marginBottom: 14
  }
}, c.t), c.l.map(x => /*#__PURE__*/React.createElement("a", {
  key: x,
  href: "#",
  style: {
    display: 'block',
    fontFamily: 'Inter',
    fontSize: 13,
    color: '#faf8f3',
    textDecoration: 'none',
    padding: '5px 0'
  }
}, x))))), /*#__PURE__*/React.createElement("div", {
  style: {
    paddingTop: 24,
    borderTop: '1px solid rgba(250,248,243,.15)',
    display: 'flex',
    justifyContent: 'space-between',
    fontFamily: 'Geist Mono,monospace',
    fontSize: 10,
    color: '#94a3b8',
    letterSpacing: '0.15em',
    textTransform: 'uppercase'
  }
}, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 FluxLocatif Inc."), /*#__PURE__*/React.createElement("span", null, "Montr\xE9al \xB7 Qu\xE9bec \xB7 Canada"), /*#__PURE__*/React.createElement("span", null, "Vol. 01 \u2014 \u2116 001"))));
Object.assign(window, {
  NumberedServices,
  PullQuote,
  PricingStrip,
  EditorialCTA,
  EditorialFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/WebSections.jsx", error: String((e && e.message) || e) }); }

})();
