import React, { useState } from 'react';
import { 
  Truck, ClipboardCheck, ShieldAlert, MapPin, 
  CheckCircle, Clock, AlertTriangle, PlusCircle, User, Settings, Globe, X
} from 'lucide-react';

// Diccionario de traducciones (Español, Inglés, Chino)
const dict = {
  es: {
    app_title: "CHSGIII",
    app_subtitle: "Gestión de Transporte",
    nav_dashboard: "Panel de Viajes",
    nav_request: "Nueva Solicitud",
    nav_checklist: "Checklist Vehicular",
    nav_fleet: "Estado de Flota",
    user_role: "Administración Camp.",
    lang_title: "Idioma",
    dash_title: "Panel de Control de Viajes",
    dash_sub: "Reemplazo del grupo de WhatsApp 'TRASLADOS HGP'",
    kpi_active: "Viajes Activos",
    kpi_pending: "Solicitudes Pendientes",
    kpi_fleet: "Vehículos Operativos",
    kpi_alerts: "Alertas",
    table_title: "Monitoreo en Tiempo Real",
    table_update: "Actualizado hace 1 min",
    th_id: "ID Viaje",
    th_driver: "Conductor / Responsable",
    th_vehicle: "Vehículo",
    th_dest: "Destino",
    th_type: "Tipo",
    th_status: "Estado",
    th_action: "Acción (Vigilancia)",
    status_route: "En Ruta",
    status_pending: "Pendiente",
    btn_track: "Ver Seguimiento",
    req_title: "Programación de Transporte",
    req_sub: "Reemplaza comunicaciones de 'PROGRAMA DE TRASLADO'",
    req_resp: "Responsable del Traslado *",
    req_resp_ph: "Nombre completo",
    req_mgr: "Gerente que Autoriza *",
    req_mgr_ph: "Seleccionar Gerente...",
    req_mgr_op: "Gerencia Operaciones",
    req_mgr_sec: "Gerencia Seguridad",
    req_mgr_admin: "Administración",
    req_type: "Tipo de Traslado *",
    req_type_hgp: "HGP",
    req_type_3rd: "Tercero",
    req_date: "Fecha y Hora Requerida",
    req_just: "Justificación (Prioridad a actividades críticas) *",
    req_just_ph: "Indicar motivo del viaje, bienes o equipos a trasladar...",
    btn_cancel: "Cancelar",
    btn_send: "Enviar para Aprobación",
    chk_title: "Checklist Pre-Salida",
    chk_sub: "Condición y control de vehículos (Obligatorio)",
    chk_alert: "Atención: No se permitirá el inicio del viaje si existen observaciones críticas de seguridad. Para viajes largos, se solicitará confirmación de alcotest.",
    chk_insp: "Inspección de Unidad",
    chk_veh: "Vehículo: A1B-234",
    chk_1: "1. Estado General (Carrocería, espejos limpios)",
    chk_2: "2. Sistema de Frenos (Operatividad comprobada)",
    chk_3: "3. Sistema de Luces (Altas, bajas, direccionales, freno)",
    chk_4: "4. Neumáticos (Presión adecuada, llanta de repuesto)",
    chk_5: "5. Combustible (Nivel suficiente para el traslado)",
    chk_6: "6. Equipos mínimos y Herramientas (Botiquín, extintor, cono)",
    chk_sec: "Seguridad Operacional del Conductor",
    chk_sec_1: "Alcotest realizado por vigilancia (Solo viajes largos)",
    chk_sec_2: "Declaro NO estar bajo condiciones de fatiga extrema",
    chk_sec_3: "Clima y visibilidad óptimas para conducción",
    chk_sign_txt: "Al guardar, usted firma digitalmente este checklist.",
    btn_sign: "Firmar e Iniciar Viaje",
    flt_title: "Gestión de Mantenimiento y Disponibilidad",
    flt_sub: "Uso exclusivo de Administración de Campamento",
    flt_res: "Resumen de Flota",
    flt_op: "Unidades Operativas",
    flt_back: "Unidades de Respaldo",
    flt_maint: "En Mantenimiento Correctivo",
    flt_next: "Próximos Mantenimientos",
    flt_truck1: "Camioneta A1B-234",
    flt_truck1_desc: "Mantenimiento preventivo de 10,000 km en 2 días.",
    flt_truck2: "Furgón XYZ-987",
    flt_truck2_desc: "Cambio de neumáticos urgente reportado en checklist."
  },
  en: {
    app_title: "CHSGIII",
    app_subtitle: "Transport Management",
    nav_dashboard: "Trips Dashboard",
    nav_request: "New Request",
    nav_checklist: "Vehicle Checklist",
    nav_fleet: "Fleet Status",
    user_role: "Camp Administration",
    lang_title: "Language",
    dash_title: "Trips Control Panel",
    dash_sub: "Replacement for 'TRASLADOS HGP' WhatsApp group",
    kpi_active: "Active Trips",
    kpi_pending: "Pending Requests",
    kpi_fleet: "Operational Vehicles",
    kpi_alerts: "Alerts",
    table_title: "Real-Time Monitoring",
    table_update: "Updated 1 min ago",
    th_id: "Trip ID",
    th_driver: "Driver / Responsible",
    th_vehicle: "Vehicle",
    th_dest: "Destination",
    th_type: "Type",
    th_status: "Status",
    th_action: "Action (Security)",
    status_route: "On Route",
    status_pending: "Pending",
    btn_track: "View Tracking",
    req_title: "Transport Scheduling",
    req_sub: "Replaces 'PROGRAMA DE TRASLADO' communications",
    req_resp: "Responsible for Transfer *",
    req_resp_ph: "Full name",
    req_mgr: "Authorizing Manager *",
    req_mgr_ph: "Select Manager...",
    req_mgr_op: "Operations Mgmt",
    req_mgr_sec: "Security Mgmt",
    req_mgr_admin: "Administration",
    req_type: "Transfer Type *",
    req_type_hgp: "HGP",
    req_type_3rd: "Third Party",
    req_date: "Required Date and Time",
    req_just: "Justification (Priority to critical activities) *",
    req_just_ph: "Indicate reason for trip, goods or equipment to transfer...",
    btn_cancel: "Cancel",
    btn_send: "Send for Approval",
    chk_title: "Pre-Departure Checklist",
    chk_sub: "Vehicle condition and control (Mandatory)",
    chk_alert: "Attention: Departure will not be allowed if there are critical safety observations. For long trips, breathalyzer confirmation is required.",
    chk_insp: "Unit Inspection",
    chk_veh: "Vehicle: A1B-234",
    chk_1: "1. General Condition (Bodywork, clean mirrors)",
    chk_2: "2. Brake System (Operation verified)",
    chk_3: "3. Lighting System (High, low, turn signals, brake)",
    chk_4: "4. Tires (Adequate pressure, spare tire)",
    chk_5: "5. Fuel (Sufficient level for transfer)",
    chk_6: "6. Minimum Equipment & Tools (First aid kit, extinguisher, cone)",
    chk_sec: "Driver Operational Security",
    chk_sec_1: "Breathalyzer test by security (Long trips only)",
    chk_sec_2: "I declare NOT to be under extreme fatigue conditions",
    chk_sec_3: "Optimal weather and visibility for driving",
    chk_sign_txt: "By saving, you digitally sign this checklist.",
    btn_sign: "Sign and Start Trip",
    flt_title: "Maintenance and Availability Mgmt",
    flt_sub: "Exclusive use of Camp Administration",
    flt_res: "Fleet Summary",
    flt_op: "Operational Units",
    flt_back: "Backup Units",
    flt_maint: "In Corrective Maintenance",
    flt_next: "Upcoming Maintenance",
    flt_truck1: "Pickup A1B-234",
    flt_truck1_desc: "10,000 km preventive maintenance in 2 days.",
    flt_truck2: "Van XYZ-987",
    flt_truck2_desc: "Urgent tire change reported in checklist."
  },
  zh: {
    app_title: "CHSGIII",
    app_subtitle: "运输管理",
    nav_dashboard: "行程面板",
    nav_request: "新请求",
    nav_checklist: "车辆检查单",
    nav_fleet: "车队状态",
    user_role: "营地管理",
    lang_title: "语言",
    dash_title: "行程控制面板",
    dash_sub: "替代'TRASLADOS HGP' WhatsApp群组",
    kpi_active: "活跃行程",
    kpi_pending: "待处理请求",
    kpi_fleet: "可用车辆",
    kpi_alerts: "警报",
    table_title: "实时监控",
    table_update: "1分钟前更新",
    th_id: "行程ID",
    th_driver: "司机/负责人",
    th_vehicle: "车辆",
    th_dest: "目的地",
    th_type: "类型",
    th_status: "状态",
    th_action: "操作 (安保)",
    status_route: "途中",
    status_pending: "待处理",
    btn_track: "查看追踪",
    req_title: "运输调度",
    req_sub: "替代'PROGRAMA DE TRASLADO'通讯",
    req_resp: "调动负责人 *",
    req_resp_ph: "全名",
    req_mgr: "授权经理 *",
    req_mgr_ph: "选择经理...",
    req_mgr_op: "运营管理",
    req_mgr_sec: "安全管理",
    req_mgr_admin: "行政",
    req_type: "调动类型 *",
    req_type_hgp: "HGP",
    req_type_3rd: "第三方",
    req_date: "要求日期和时间",
    req_just: "理由 (优先考虑关键活动) *",
    req_just_ph: "说明行程原因，需转移的货物或设备...",
    btn_cancel: "取消",
    btn_send: "发送审批",
    chk_title: "出发前检查单",
    chk_sub: "车辆状况和控制 (强制性)",
    chk_alert: "注意：如果存在严重的安全问题，将不允许出发。对于长途旅行，将要求进行呼气测试确认。",
    chk_insp: "单位检查",
    chk_veh: "车辆：A1B-234",
    chk_1: "1. 总体状况 (车身，后视镜清洁)",
    chk_2: "2. 刹车系统 (功能正常)",
    chk_3: "3. 照明系统 (远光，近光，转向灯，刹车)",
    chk_4: "4. 轮胎 (气压充足，备用轮胎)",
    chk_5: "5. 燃油 (调动所需油量充足)",
    chk_6: "6. 最低设备和工具 (急救箱，灭火器，锥形筒)",
    chk_sec: "驾驶员操作安全",
    chk_sec_1: "由安保人员进行呼气测试 (仅限长途)",
    chk_sec_2: "我声明我没有处于极度疲劳状态",
    chk_sec_3: "适合驾驶的最佳天气和能见度",
    chk_sign_txt: "保存即表示您对此检查单进行数字签名。",
    btn_sign: "签名并开始行程",
    flt_title: "维护和可用性管理",
    flt_sub: "营地管理专属",
    flt_res: "车队摘要",
    flt_op: "运营单位",
    flt_back: "备用单位",
    flt_maint: "在纠正性维护中",
    flt_next: "即将到来的维护",
    flt_truck1: "皮卡 A1B-234",
    flt_truck1_desc: "2天后进行10,000公里预防性维护。",
    flt_truck2: "面包车 XYZ-987",
    flt_truck2_desc: "检查单中报告了紧急更换轮胎。"
  }
};

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [lang, setLang] = useState('es'); // Estado para el idioma
  
  // Función helper para obtener el texto traducido
  const t = dict[lang];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-col shadow-xl">
        <div className="p-6 pb-2">
          <h1 className="text-2xl font-bold tracking-wider text-blue-400">{t.app_title}</h1>
          <p className="text-xs text-slate-400 mt-1">{t.app_subtitle}</p>
        </div>

        {/* Language Switcher */}
        <div className="px-6 py-4 mb-2 border-b border-slate-800">
          <p className="text-[10px] text-slate-500 mb-2 uppercase font-semibold flex items-center gap-1">
            <Globe size={12} /> {t.lang_title}
          </p>
          <div className="flex space-x-1">
            <button onClick={() => setLang('es')} className={`flex-1 py-1 text-xs font-medium rounded transition-colors ${lang === 'es' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>ES</button>
            <button onClick={() => setLang('en')} className={`flex-1 py-1 text-xs font-medium rounded transition-colors ${lang === 'en' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>EN</button>
            <button onClick={() => setLang('zh')} className={`flex-1 py-1 text-xs font-medium rounded transition-colors ${lang === 'zh' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>中文</button>
          </div>
        </div>

        <nav className="flex-1 px-4 py-2 space-y-2">
          <NavItem 
            icon={<MapPin size={20} />} 
            label={t.nav_dashboard} 
            isActive={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <NavItem 
            icon={<PlusCircle size={20} />} 
            label={t.nav_request} 
            isActive={activeTab === 'request'} 
            onClick={() => setActiveTab('request')} 
          />
          <NavItem 
            icon={<ClipboardCheck size={20} />} 
            label={t.nav_checklist} 
            isActive={activeTab === 'checklist'} 
            onClick={() => setActiveTab('checklist')} 
          />
          <NavItem 
            icon={<Truck size={20} />} 
            label={t.nav_fleet} 
            isActive={activeTab === 'fleet'} 
            onClick={() => setActiveTab('fleet')} 
          />
        </nav>
        <div className="p-4 border-t border-slate-700 flex items-center space-x-3 bg-slate-900 mt-auto">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center shrink-0">
            <User size={20} className="text-slate-300" />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate">Administrador Marco Melgarejo</p>
            <p className="text-xs text-slate-400 truncate">{t.user_role}</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        {activeTab === 'dashboard' && <Dashboard t={t} />}
        {activeTab === 'request' && <RequestForm t={t} />}
        {activeTab === 'checklist' && <ChecklistForm t={t} />}
        {activeTab === 'fleet' && <FleetDashboard t={t} />}
      </main>
    </div>
  );
};

// --- Components ---

const NavItem = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
    }`}
  >
    {icon}
    <span className="font-medium text-left">{label}</span>
  </button>
);

const Dashboard = ({ t }) => {
  const [trackingTrip, setTrackingTrip] = useState(null);

  const activeTrips = [
    { id: 'TRX-001', driver: 'Juan Pérez', vehicle: 'Camioneta 4x4 (A1B-234)', status: t.status_route, dest: 'Planta Principal', type: 'HGP' },
    { id: 'TRX-002', driver: 'Mario Gómez', vehicle: 'Furgón (XYZ-987)', status: t.status_pending, dest: 'Almacén Central', type: t.req_type_3rd },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">{t.dash_title}</h2>
        <p className="text-slate-500 mt-1">{t.dash_sub}</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title={t.kpi_active} value="4" icon={<MapPin className="text-blue-500" />} />
        <KpiCard title={t.kpi_pending} value="7" icon={<Clock className="text-orange-500" />} />
        <KpiCard title={t.kpi_fleet} value="12/15" icon={<CheckCircle className="text-green-500" />} />
        <KpiCard title={t.kpi_alerts} value="0" icon={<ShieldAlert className="text-red-500" />} />
      </div>

      {/* Active Trips Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <h3 className="text-lg font-semibold text-slate-800">{t.table_title}</h3>
          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">{t.table_update}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm">
                <th className="p-4 font-medium">{t.th_id}</th>
                <th className="p-4 font-medium">{t.th_driver}</th>
                <th className="p-4 font-medium">{t.th_vehicle}</th>
                <th className="p-4 font-medium">{t.th_dest}</th>
                <th className="p-4 font-medium">{t.th_type}</th>
                <th className="p-4 font-medium">{t.th_status}</th>
                <th className="p-4 font-medium">{t.th_action}</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-100">
              {activeTrips.map((trip) => (
                <tr key={trip.id} className="hover:bg-slate-50">
                  <td className="p-4 font-medium text-slate-900">{trip.id}</td>
                  <td className="p-4">{trip.driver}</td>
                  <td className="p-4 text-slate-600">{trip.vehicle}</td>
                  <td className="p-4">{trip.dest}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 bg-slate-100 border border-slate-200 rounded text-xs font-medium">{trip.type}</span>
                  </td>
                  <td className="p-4">
                    <span className={`flex items-center space-x-1 ${trip.status === t.status_route ? 'text-blue-600' : 'text-orange-600'}`}>
                      {trip.status === t.status_route ? <MapPin size={14} /> : <Clock size={14} />}
                      <span className="font-medium whitespace-nowrap">{trip.status}</span>
                    </span>
                  </td>
                  <td className="p-4">
                     <button 
                       onClick={() => setTrackingTrip(trip)}
                       className="text-xs bg-slate-900 text-white px-3 py-1.5 rounded hover:bg-slate-800 whitespace-nowrap transition-colors"
                     >
                       {t.btn_track}
                     </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Seguimiento GPS (Demo) */}
      {trackingTrip && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <MapPin className="text-blue-500" size={18} /> 
                Seguimiento: {trackingTrip.id}
              </h3>
              <button 
                onClick={() => setTrackingTrip(null)} 
                className="text-slate-400 hover:text-slate-700 bg-slate-200/50 hover:bg-slate-200 rounded-full p-1 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              {/* Fake Map UI */}
              <div className="bg-slate-100 h-48 rounded-lg flex items-center justify-center border border-slate-200 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#475569 1.5px, transparent 1.5px)', backgroundSize: '16px 16px'}}></div>
                <div className="relative text-center z-10 bg-white/90 p-4 rounded-xl shadow-sm backdrop-blur-md border border-slate-100">
                  <MapPin className="text-red-500 mx-auto mb-2 animate-bounce" size={32} />
                  <p className="text-sm font-bold text-slate-800">Señal GPS Activa</p>
                  <p className="text-xs text-slate-500">Actualizando ubicación en tiempo real...</p>
                </div>
              </div>

              {/* Trip Data */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-xs text-slate-500 mb-0.5">Conductor</p>
                  <p className="font-semibold text-slate-800">{trackingTrip.driver}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-xs text-slate-500 mb-0.5">Destino</p>
                  <p className="font-semibold text-slate-800">{trackingTrip.dest}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-xs text-slate-500 mb-0.5">Velocidad Actual</p>
                  <p className="font-semibold text-slate-800">{trackingTrip.status === t.status_route ? '45 km/h' : '0 km/h'}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-xs text-slate-500 mb-0.5">Estado</p>
                  <span className={`inline-block px-2 py-0.5 mt-0.5 text-xs font-bold rounded-md ${trackingTrip.status === t.status_route ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                    {trackingTrip.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const KpiCard = ({ title, value, icon }) => (
  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
    <div className="p-3 bg-slate-50 rounded-lg shrink-0">{icon}</div>
    <div>
      <p className="text-sm text-slate-500 font-medium">{title}</p>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
    </div>
  </div>
);

const RequestForm = ({ t }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">{t.req_title}</h2>
        <p className="text-slate-500 mt-1">{t.req_sub}</p>
      </header>

      <form className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-slate-200 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">{t.req_resp}</label>
            <input type="text" className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder={t.req_resp_ph} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">{t.req_mgr}</label>
            <select className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
              <option>{t.req_mgr_ph}</option>
              <option>{t.req_mgr_op}</option>
              <option>{t.req_mgr_sec}</option>
              <option>{t.req_mgr_admin}</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">{t.req_type}</label>
            <select className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
              <option>{t.req_type_hgp}</option>
              <option>{t.req_type_3rd}</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">{t.req_date}</label>
            <input type="datetime-local" className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">{t.req_just}</label>
          <textarea className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" rows="3" placeholder={t.req_just_ph}></textarea>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
          <button type="button" className="px-5 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition-colors">{t.btn_cancel}</button>
          <button type="button" className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-md">{t.btn_send}</button>
        </div>
      </form>
    </div>
  );
};

const ChecklistForm = ({ t }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">{t.chk_title}</h2>
        <p className="text-slate-500 mt-1">{t.chk_sub}</p>
      </header>

      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg flex items-start space-x-3">
        <AlertTriangle className="text-yellow-600 shrink-0 mt-0.5" size={20} />
        <p className="text-sm text-yellow-800">
          <strong>{t.chk_alert.split(':')[0]}:</strong> {t.chk_alert.split(':')[1] || t.chk_alert}
        </p>
      </div>

      <form className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-semibold text-slate-800">{t.chk_insp}</h3>
            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">{t.chk_veh}</span>
          </div>
          
          <div className="space-y-3">
            <CheckItem label={t.chk_1} />
            <CheckItem label={t.chk_2} />
            <CheckItem label={t.chk_3} />
            <CheckItem label={t.chk_4} />
            <CheckItem label={t.chk_5} />
            <CheckItem label={t.chk_6} />
          </div>
        </div>

        <div className="p-6 border-b border-slate-100 bg-slate-50 space-y-4">
           <h3 className="font-semibold text-slate-800">{t.chk_sec}</h3>
           <div className="space-y-3">
            <CheckItem label={t.chk_sec_1} />
            <CheckItem label={t.chk_sec_2} />
            <CheckItem label={t.chk_sec_3} />
          </div>
        </div>

        <div className="p-6 bg-white flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500 italic text-center sm:text-left">{t.chk_sign_txt}</p>
          <button type="button" className="w-full sm:w-auto px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors shadow-md flex items-center justify-center space-x-2">
            <CheckCircle size={18} />
            <span>{t.btn_sign}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

const CheckItem = ({ label }) => (
  <label className="flex items-start sm:items-center space-x-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
    <input type="checkbox" className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500 shrink-0 mt-0.5 sm:mt-0" />
    <span className="text-sm font-medium text-slate-700 leading-snug">{label}</span>
  </label>
);

const FleetDashboard = ({ t }) => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">{t.flt_title}</h2>
        <p className="text-slate-500 mt-1">{t.flt_sub}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Disponibilidad Card */}
         <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center"><Truck className="mr-2" size={20}/> {t.flt_res}</h3>
            <div className="space-y-4">
               <div className="flex justify-between items-center p-3 bg-green-50 text-green-800 rounded-lg">
                 <span className="font-medium">{t.flt_op}</span>
                 <span className="text-xl font-bold">12</span>
               </div>
               <div className="flex justify-between items-center p-3 bg-yellow-50 text-yellow-800 rounded-lg">
                 <span className="font-medium">{t.flt_back}</span>
                 <span className="text-xl font-bold">2</span>
               </div>
               <div className="flex justify-between items-center p-3 bg-red-50 text-red-800 rounded-lg">
                 <span className="font-medium">{t.flt_maint}</span>
                 <span className="text-xl font-bold">1</span>
               </div>
            </div>
         </div>

         {/* Alertas Mantenimiento */}
         <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center"><Settings className="mr-2 text-slate-500" size={20}/> {t.flt_next}</h3>
            <div className="space-y-3">
                <div className="p-3 border-l-4 border-yellow-500 bg-slate-50 rounded-r-lg">
                  <p className="font-semibold text-slate-800 text-sm">{t.flt_truck1}</p>
                  <p className="text-xs text-slate-500">{t.flt_truck1_desc}</p>
                </div>
                <div className="p-3 border-l-4 border-red-500 bg-slate-50 rounded-r-lg">
                  <p className="font-semibold text-slate-800 text-sm">{t.flt_truck2}</p>
                  <p className="text-xs text-slate-500">{t.flt_truck2_desc}</p>
                </div>
            </div>
         </div>
      </div>
    </div>
  )
}

export default App;