// src/App.js
import React, { useState, useEffect, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';

// ── Supabase client (public anon key is safe in frontend) ────
const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY
);

// ── Icons (inline SVG to avoid extra dependencies) ──────────
const Icon = {
  Truck:      ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  Search:     ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  ChevLeft:   ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="m15 18-6-6 6-6"/></svg>,
  ChevRight:  ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="m9 18 6-6-6-6"/></svg>,
  ChevDown:   ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="m6 9 6 6 6-6"/></svg>,
  ChevUp:     ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="m18 15-6-6-6 6"/></svg>,
  Refresh:    ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>,
  Bell:       ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  Filter:     ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
  Download:   ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  X:          ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M18 6 6 18M6 6l12 12"/></svg>,
  Check:      ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><polyline points="20 6 9 13 4 10"/></svg>,
  User:       ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Zap:        ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Clock:      ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Mail:       ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  Settings:   ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
};

export default function InboundReceivingCalendar() {
  const [currentDate, setCurrentDate]   = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [poData, setPoData]             = useState([]);
  const [loading, setLoading]           = useState(true);
  const [initialLoad, setInitialLoad]   = useState(true);
  const [error, setError]               = useState(null);
  const [searchTerm, setSearchTerm]     = useState('');
  const [selectedAssignees, setSelectedAssignees] = useState({});
  const [view, setView]                 = useState('calendar');
  const [showFilters, setShowFilters]   = useState(false);
  const [filters, setFilters]           = useState({ vendor: '', dateFrom: '', dateTo: '' });
  const [notifications, setNotifications] = useState([]);
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [emailModal, setEmailModal]     = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [autoRefresh, setAutoRefresh]   = useState(true);
  const [nextRefresh, setNextRefresh]   = useState(null);
  const [isLive, setIsLive]             = useState(false);
  const [weekDropdownOpen, setWeekDropdownOpen] = useState(false);
  const [weekDropdownWeek, setWeekDropdownWeek] = useState(null);
  const [dockExpanded, setDockExpanded] = useState(true);
  const [dockMinimized, setDockMinimized] = useState(false);

  const refreshInterval = useRef(null);
  const realtimeChannel = useRef(null);
  const weekDropdownRef = useRef(null);

  // ── Team & rules ───────────────────────────────────────────
  const teamMembers = [
    { id:1, name:'Michael Lupo',   role:'Receiving',         email:'michael.lupo@powerpak.net',   color:'bg-blue-500',   initials:'ML' },
    { id:2, name:'Gary Levine',    role:'Receiving',         email:'gary.levine@powerpak.net',    color:'bg-green-500',  initials:'GL' },
    { id:3, name:'Emmalie Doling', role:'Receiving',         email:'Emmalie.Doling@powerpak.net', color:'bg-purple-500', initials:'ED' },
    { id:4, name:'Steve Garces',   role:'Receiving',         email:'Steve.Garces@powerpak.net',   color:'bg-orange-500', initials:'SG' },
    { id:5, name:'Thomas Dolan',   role:'Receiving',         email:'Thomas.dolan@powerpak.net',   color:'bg-pink-500',   initials:'TD' },
    { id:6, name:'Nisha Saxena',   role:'Receiving',         email:'nisha.saxena@powerpak.net',   color:'bg-cyan-500',   initials:'NS' },
    { id:7, name:'Jon Ryder',      role:'PIP/Rockland Lead', email:'Jon.Ryder@powerpak.com',      color:'bg-red-500',    initials:'JR' },
  ];

  const autoAssignRules = [
    { vendorMatch:'protective industrial', assignTo:7 },
    { vendorMatch:'pip',                   assignTo:7 },
    { vendorMatch:'rockland',              assignTo:7 },
  ];

  const colorCodes = {
    appointment: { bg:'bg-purple-100', border:'border-purple-500', text:'text-purple-800', label:'Appointment',        icon:'📅', priority:0 },
    priority:    { bg:'bg-red-100',    border:'border-red-500',    text:'text-red-800',    label:'Priority Receiving', icon:'🔴', priority:1 },
    backorder:   { bg:'bg-orange-100', border:'border-orange-500', text:'text-orange-800', label:'Backorder',          icon:'🟠', priority:2 },
    pipRockland: { bg:'bg-blue-100',   border:'border-blue-500',   text:'text-blue-800',   label:'PIP / Rockland',     icon:'🔵', priority:3 },
    standard:    { bg:'bg-gray-50',    border:'border-gray-300',   text:'text-gray-700',   label:'Standard',           icon:'⚪', priority:4 },
  };

  const getColorCode = (po) => {
    const cls    = (po.classification || '').toLowerCase();
    const vendor = (po.vendor_name    || '').toLowerCase();
    const memo   = (po.memo           || '').toLowerCase();
    if (cls.includes('appointment')) return colorCodes.appointment;
    if (cls.includes('priority'))    return colorCodes.priority;
    if (cls.includes('backorder') || memo.includes('backorder') || memo.includes('bo ') || memo.includes(' bo')) return colorCodes.backorder;
    if (vendor.includes('protective industrial') || vendor.includes('pip') || vendor.includes('rockland')) return colorCodes.pipRockland;
    return colorCodes.standard;
  };

  // ── Demo data ──────────────────────────────────────────────
  const demoPoData = [
    { po_id:92002, po_number:'92002', vendor_name:'Studson Inc.',                   expected_date:'2026-03-03', memo:'Hard hats for NYCHA project',            tracking:null,                 amount:2890.00,  classification:'Appointment 3/3 9AM',  createdBy:'Michael Lupo'  },
    { po_id:92003, po_number:'92003', vendor_name:'Rockland Safety',                expected_date:'2026-03-03', memo:'A6 Cut gloves - backordered 2 weeks',    tracking:null,                 amount:6720.00,  classification:'Backorder',            createdBy:'Gary Levine'   },
    { po_id:92004, po_number:'92004', vendor_name:'MSA Safety Sales LLC',           expected_date:'2026-03-04', memo:'V-Gard helmets - URGENT for job start',  tracking:'1ZE180820313456789', amount:3150.00,  classification:'Priority Receiving',   createdBy:'Emmalie Doling'},
    { po_id:92008, po_number:'92008', vendor_name:'Duramitt Sdn Bhd (2RABOND)',     expected_date:'2026-03-09', memo:'MX15 Nylon gloves container',            tracking:null,                 amount:18500.00, classification:'Appointment 3/9 7AM',  createdBy:'Gary Levine'   },
    { po_id:92009, po_number:'92009', vendor_name:'Rockland Safety',                expected_date:'2026-03-09', memo:'FR contractor vests - ASAP',             tracking:null,                 amount:5670.00,  classification:'Priority Receiving',   createdBy:'Michael Lupo'  },
    { po_id:92012, po_number:'92012', vendor_name:'KStrong Inc',                    expected_date:'2026-03-12', memo:'Fall protection harnesses',              tracking:null,                 amount:7200.00,  classification:'Appointment 3/12 10AM',createdBy:'Thomas Dolan'  },
    { po_id:92016, po_number:'92016', vendor_name:'Zhejiang Shunfa Reflective',     expected_date:'2026-03-17', memo:'Class 3 mesh vests container arrival',   tracking:null,                 amount:24500.00, classification:'Appointment 3/17 6AM', createdBy:'Emmalie Doling' },
    { po_id:92017, po_number:'92017', vendor_name:'Rockland Safety',                expected_date:'2026-03-17', memo:'Nitrile gloves HD orange - partial BO',  tracking:null,                 amount:4350.00,  classification:'Backorder',            createdBy:'Steve Garces'  },
    { po_id:92019, po_number:'92019', vendor_name:'Protective Industrial Products', expected_date:'2026-03-19', memo:'URGENT - Coated gloves for ConEd',       tracking:null,                 amount:5890.00,  classification:'Priority Receiving',   createdBy:'Nisha Saxena'  },
    { po_id:92021, po_number:'92021', vendor_name:'Safeway Sling USA',              expected_date:'2026-03-23', memo:'Rigging slings - appointment required',  tracking:null,                 amount:8900.00,  classification:'Appointment 3/23 8AM', createdBy:'Michael Lupo'  },
    { po_id:92022, po_number:'92022', vendor_name:'NGUYEN MAN MECHANICAL',          expected_date:'2026-03-24', memo:'Steel fence panels - container',         tracking:null,                 amount:16264.86, classification:'Appointment 3/24 7AM', createdBy:'Emmalie Doling' },
    { po_id:92026, po_number:'92026', vendor_name:'Protective Industrial Products', expected_date:'2026-03-30', memo:'End of month restock - multiple items',  tracking:null,                 amount:7800.00,  classification:'Priority Receiving',   createdBy:'Gary Levine'   },
    { po_id:92027, po_number:'92027', vendor_name:'J.B.International',              expected_date:'2026-03-31', memo:'FR vests container - Q2 inventory',      tracking:null,                 amount:32000.00, classification:'Appointment 3/31 6AM', createdBy:'Michael Lupo'  },
  ];

  // ── Helpers ────────────────────────────────────────────────
  const parseDate = (d) => {
    if (!d) return null;
    if (d.includes('/')) { const [m,day,y]=d.split('/'); return `${y}-${m.padStart(2,'0')}-${day.padStart(2,'0')}`; }
    return d;
  };

  const applyAutoAssignments = (pos) => {
    const a = {};
    pos.forEach(po => {
      const v = (po.vendor_name || '').toLowerCase();
      for (const rule of autoAssignRules) {
        if (v.includes(rule.vendorMatch)) { a[po.po_id] = rule.assignTo; break; }
      }
    });
    return a;
  };

  const addNotification = (type, message) =>
    setNotifications(prev => [{ id:Date.now(), type, message, time:new Date() }, ...prev.slice(0,19)]);

  // ── Supabase ───────────────────────────────────────────────
  const loadAssignmentsFromDB = async () => {
    const { data, error } = await supabase.from('po_assignments').select('*');
    if (error) { console.error('Supabase load:', error); return; }
    const map = {};
    data.forEach(row => { map[row.po_id] = row.assignee_id; });
    setSelectedAssignees(map);
  };

  const saveAssignmentToDB = async (poId, assigneeId) => {
    const { error } = await supabase.from('po_assignments').upsert(
      { po_id: String(poId), assignee_id: assigneeId, updated_at: new Date().toISOString() },
      { onConflict: 'po_id' }
    );
    if (error) console.error('Supabase save:', error);
  };

  const subscribeToAssignments = () => {
    realtimeChannel.current = supabase
      .channel('po_assignments_changes')
      .on('postgres_changes',
        { event:'*', schema:'public', table:'po_assignments' },
        (payload) => {
          const { eventType, new:row, old } = payload;
          setSelectedAssignees(prev => {
            const next = { ...prev };
            if (eventType === 'DELETE') delete next[old.po_id];
            else next[row.po_id] = row.assignee_id;
            return next;
          });
          const person = teamMembers.find(t => t.id === row?.assignee_id);
          if (person) addNotification('sync', `PO#${row.po_id} → ${person.name} (live)`);
        }
      )
      .subscribe();
  };

  // ── NetSuite fetch via our secure API route ────────────────
  const loadFromNetSuite = async () => {
    setLoading(true); setError(null);
    try {
      // Calls /api/pos — our Vercel serverless function that holds the API key
      const response = await fetch('/api/pos', { method:'POST', headers:{'Content-Type':'application/json'} });
      if (!response.ok) throw new Error(`API error ${response.status}`);

      const result = await response.json();
      const text = [
        ...(result.content?.filter(c=>c.type==='text').map(c=>c.text) || []),
        ...(result.content?.filter(c=>c.type==='mcp_tool_result').map(c=>c.content?.[0]?.text) || []),
      ].join('');

      const parsed = JSON.parse(text.replace(/```json|```/g,'').trim());
      if (Array.isArray(parsed) && parsed.length > 0) {
        const formatted = parsed.map((p,i) => ({
          po_id:          p['PO Number'] ? `${p['PO Number']}-${i}` : i,
          po_number:      p['PO Number'],
          vendor_name:    p['Vendor'],
          expected_date:  p['Expected Receipt Date'] ? parseDate(p['Expected Receipt Date']) : null,
          memo:           p['Memo'],
          classification: p['Classification'] || p['Class'] || '',
          createdBy:      p['Created By'] || '',
          amount:         parseFloat(p['Amount']) || 0,
          tracking:       p['Tracking'] || null,
        }));
        setPoData(formatted);
        setSelectedAssignees(prev => ({ ...applyAutoAssignments(formatted), ...prev }));
        setIsLive(true);
        addNotification('refresh', `Loaded ${formatted.length} POs from NetSuite`);
        setLoading(false);
        setInitialLoad(false);
        return;
      }
    } catch (e) {
      console.error('NetSuite fetch error:', e);
    }

    if (initialLoad) {
      setPoData(demoPoData);
      setSelectedAssignees(prev => ({ ...applyAutoAssignments(demoPoData), ...prev }));
      setIsLive(false);
      setError('Could not reach NetSuite — showing demo data. Click Refresh to retry.');
    }
    setInitialLoad(false);
    setLoading(false);
  };

  // ── Init ───────────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      await loadAssignmentsFromDB();
      subscribeToAssignments();
      await loadFromNetSuite();
    })();
    return () => {
      if (realtimeChannel.current) supabase.removeChannel(realtimeChannel.current);
      if (refreshInterval.current)  clearInterval(refreshInterval.current);
    };
  }, []);

  useEffect(() => {
    if (autoRefresh) {
      setNextRefresh(new Date(Date.now() + 3_600_000));
      refreshInterval.current = setInterval(() => {
        loadFromNetSuite();
        setNextRefresh(new Date(Date.now() + 3_600_000));
      }, 3_600_000);
    }
    return () => { if (refreshInterval.current) clearInterval(refreshInterval.current); };
  }, [autoRefresh]);

  useEffect(() => {
    const h = (e) => { if (weekDropdownRef.current && !weekDropdownRef.current.contains(e.target)) setWeekDropdownOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  // ── Assign ─────────────────────────────────────────────────
  const assignPerson = async (poId, personId) => {
    const person = teamMembers.find(t => t.id === personId);
    const po     = poData.find(p => p.po_id === poId);
    setSelectedAssignees(prev => ({ ...prev, [poId]: personId }));
    await saveAssignmentToDB(poId, personId);
    if (person && po) {
      addNotification('assignment', `PO#${po.po_number} assigned to ${person.name}`);
      setEmailModal({ po, person });
    }
  };

  // ── Filtered POs ───────────────────────────────────────────
  const filteredPOs = poData.filter(po => {
    const memo   = (po.memo           || '').toLowerCase();
    const cls    = (po.classification || '').toLowerCase();
    const author = (po.createdBy      || '').toLowerCase();
    if (memo.includes('dropship') || cls.includes('dropship')) return false;
    if (author.includes('jon ryder') || author.includes('jon.ryder')) return false;
    const term = searchTerm.toLowerCase();
    if (term && !po.po_number?.toLowerCase().includes(term) && !po.vendor_name?.toLowerCase().includes(term) && !po.memo?.toLowerCase().includes(term)) return false;
    if (filters.vendor && !po.vendor_name?.toLowerCase().includes(filters.vendor.toLowerCase())) return false;
    const d = parseDate(po.expected_date);
    if (filters.dateFrom && d && d < filters.dateFrom) return false;
    if (filters.dateTo   && d && d > filters.dateTo)   return false;
    return true;
  });

  const todayStr = new Date().toISOString().split('T')[0];
  const todayPOs = filteredPOs.filter(po => parseDate(po.expected_date) === todayStr).sort((a,b) => getColorCode(a).priority - getColorCode(b).priority);

  // ── Week helpers ───────────────────────────────────────────
  const getWeekStart = (date) => { const d=new Date(date); d.setDate(d.getDate()-d.getDay()); d.setHours(0,0,0,0); return d; };
  const getWeekDates = (s)     => Array.from({length:7},(_,i)=>{ const d=new Date(s); d.setDate(d.getDate()+i); return d; });

  const getPosForDate = (day) => {
    const ds = `${currentDate.getFullYear()}-${String(currentDate.getMonth()+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    return filteredPOs.filter(po => parseDate(po.expected_date) === ds);
  };

  const getPosForWeek = (weekStart) => {
    const pos = [];
    getWeekDates(weekStart).forEach(date => {
      const ds = `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
      filteredPOs.filter(po => parseDate(po.expected_date) === ds).forEach(po => pos.push({...po, dayOfWeek:date}));
    });
    return pos.sort((a,b) => getColorCode(a).priority - getColorCode(b).priority);
  };

  const navigateMonth   = (dir) => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth()+dir, 1));
  const navigateWeek    = (dir) => { const w=new Date(selectedWeek); w.setDate(w.getDate()+(dir*7)); setSelectedWeek(w); };
  const handleWeekClick = (day) => { setSelectedWeek(getWeekStart(new Date(currentDate.getFullYear(),currentDate.getMonth(),day))); setView('week'); };

  const exportToCSV = () => {
    const rows = filteredPOs.map(po => {
      const a = teamMembers.find(t => t.id === selectedAssignees[po.po_id]);
      return [po.po_number, po.vendor_name, po.expected_date, `"${(po.memo||'').replace(/"/g,'""')}"`, po.amount||'', a?.name||''].join(',');
    });
    const blob = new Blob([['PO#,Vendor,Date,Memo,Amount,Assigned To',...rows].join('\n')], {type:'text/csv'});
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `receiving-${todayStr}.csv`; a.click();
  };

  // ── Constants ──────────────────────────────────────────────
  const months  = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const vendors  = [...new Set(poData.map(p=>p.vendor_name).filter(Boolean))].sort();
  const dropdownWeek = weekDropdownWeek || getWeekStart(new Date());
  const ddPOs        = getPosForWeek(dropdownWeek);
  const ddLabel      = (()=>{ const d=getWeekDates(dropdownWeek); return`${d[0].toLocaleDateString('en-US',{month:'short',day:'numeric'})} – ${d[6].toLocaleDateString('en-US',{month:'short',day:'numeric'})}`; })();

  // ── Sub-components ─────────────────────────────────────────
  const Avatar = ({ member, size='sm' }) => member
    ? <div title={member.name} className={`${size==='sm'?'w-7 h-7':'w-8 h-8'} ${member.color} rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0`}>{member.initials}</div>
    : <div className={`${size==='sm'?'w-7 h-7':'w-8 h-8'} rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center shrink-0`}><Icon.User /></div>;

  const AssignSelect = ({ poId, compact }) => (
    <select value={selectedAssignees[poId]||''} onChange={e=>assignPerson(poId,Number(e.target.value))} onClick={e=>e.stopPropagation()}
      className={`border rounded bg-white ${compact?'text-xs px-1 py-1':'text-sm px-2 py-1'}`}>
      <option value="">Assign...</option>
      {teamMembers.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}
    </select>
  );

  const POCard = ({ po, compact }) => {
    const cc       = getColorCode(po);
    const assignee = teamMembers.find(t => t.id === selectedAssignees[po.po_id]);
    if (compact) return (
      <div className={`border-l-4 rounded-lg px-3 py-2 ${cc.bg} ${cc.border} flex items-center gap-3`}>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-gray-800 text-sm">#{po.po_number}</span>
            <span>{cc.icon}</span>
            {po.classification && <span className="text-xs text-purple-700 font-semibold truncate">{po.classification}</span>}
          </div>
          <div className="text-xs text-gray-600 truncate">{po.vendor_name}</div>
          {po.memo && <div className="text-xs text-gray-400 truncate">{po.memo}</div>}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <Avatar member={assignee} />
          <AssignSelect poId={po.po_id} compact />
        </div>
      </div>
    );
    return (
      <div className={`border-l-4 rounded-lg p-3 ${cc.bg} ${cc.border}`}>
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-gray-800">PO# {po.po_number}</span>
              <span className={`text-xs px-2 py-0.5 rounded border ${cc.bg} ${cc.text} ${cc.border}`}>{cc.icon} {cc.label}</span>
              {po.dayOfWeek && <span className="text-xs text-gray-500">{po.dayOfWeek.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}</span>}
            </div>
            <div className="text-sm text-gray-600">{po.vendor_name}</div>
            {po.classification && <div className="text-xs text-purple-600 font-medium mt-0.5">{po.classification}</div>}
            {po.memo && <div className="text-xs text-gray-500 mt-0.5 truncate">{po.memo}</div>}
            {po.tracking && <div className="text-xs text-blue-600 mt-0.5">📦 {po.tracking}</div>}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Avatar member={assignee} size="md" />
            <AssignSelect poId={po.po_id} />
          </div>
        </div>
      </div>
    );
  };

  // ── Calendar render ────────────────────────────────────────
  const renderCalendar = () => {
    const daysInMonth = new Date(currentDate.getFullYear(),currentDate.getMonth()+1,0).getDate();
    const firstDay    = new Date(currentDate.getFullYear(),currentDate.getMonth(),1).getDay();
    const cells = [];
    for (let i=0;i<firstDay;i++) cells.push(<div key={`e-${i}`} className="h-28 bg-gray-50 border border-gray-100 rounded"></div>);
    for (let day=1;day<=daysInMonth;day++) {
      const dayPOs  = getPosForDate(day);
      const isToday = new Date().getDate()===day && new Date().getMonth()===currentDate.getMonth() && new Date().getFullYear()===currentDate.getFullYear();
      const wkStart = getWeekStart(new Date(currentDate.getFullYear(),currentDate.getMonth(),day));
      const isCurWk = selectedWeek && wkStart.getTime()===getWeekStart(selectedWeek).getTime();
      cells.push(
        <div key={day} onClick={()=>setSelectedDate({day,pos:dayPOs})} onDoubleClick={()=>handleWeekClick(day)}
          className={`h-28 border rounded p-1 cursor-pointer hover:bg-blue-50 transition-colors overflow-hidden ${isToday?'bg-blue-100 border-blue-400 ring-2 ring-blue-300':isCurWk?'bg-emerald-50 border-emerald-200':'bg-white border-gray-200'}`}>
          <div className={`text-sm font-semibold mb-1 flex justify-between ${isToday?'text-blue-700':'text-gray-700'}`}>
            <span>{day}</span>
            {dayPOs.length>0&&<span className="bg-emerald-500 text-white text-xs px-1.5 rounded-full leading-5">{dayPOs.length}</span>}
          </div>
          <div className="space-y-0.5">
            {dayPOs.slice(0,3).map(po=>{ const cc=getColorCode(po); return(
              <div key={po.po_id} className={`text-xs px-1 py-0.5 rounded truncate flex items-center gap-1 border-l-2 ${cc.bg} ${cc.border} ${cc.text}`}>
                <span className="truncate">#{po.po_number}</span>
                {selectedAssignees[po.po_id]&&<span className={`w-2 h-2 rounded-full shrink-0 ${teamMembers.find(t=>t.id===selectedAssignees[po.po_id])?.color}`}></span>}
              </div>
            );})}
            {dayPOs.length>3&&<div className="text-xs text-gray-400 pl-1">+{dayPOs.length-3} more</div>}
          </div>
        </div>
      );
    }
    return cells;
  };

  const renderWeekView = () => {
    if (!selectedWeek) return null;
    const weekPOs   = getPosForWeek(selectedWeek);
    const weekDates = getWeekDates(selectedWeek);
    const groups = [
      {label:'Appointment',       icon:'📅', color:'text-purple-700'},
      {label:'Priority Receiving',icon:'🔴', color:'text-red-700'},
      {label:'Backorder',         icon:'🟠', color:'text-orange-700'},
      {label:'PIP / Rockland',    icon:'🔵', color:'text-blue-700'},
      {label:'Standard',          icon:'⚪', color:'text-gray-700'},
    ];
    return (
      <div className="bg-white rounded-xl shadow-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={()=>navigateWeek(-1)} className="p-2 hover:bg-gray-100 rounded-lg"><Icon.ChevLeft/></button>
          <div className="text-center">
            <h2 className="text-lg font-semibold">
              {weekDates[0].toLocaleDateString('en-US',{month:'short',day:'numeric'})} – {weekDates[6].toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}
            </h2>
            <p className="text-sm text-gray-500">{weekPOs.length} deliveries</p>
          </div>
          <button onClick={()=>navigateWeek(1)} className="p-2 hover:bg-gray-100 rounded-lg"><Icon.ChevRight/></button>
        </div>
        <div className="grid grid-cols-7 gap-1 mb-4">
          {weekDates.map((date,i)=>{
            const dp=weekPOs.filter(p=>p.dayOfWeek.toDateString()===date.toDateString());
            const isToday=date.toDateString()===new Date().toDateString();
            return(<div key={i} className={`text-center p-2 rounded-lg ${isToday?'bg-blue-100 ring-2 ring-blue-300':'bg-gray-50'}`}>
              <div className="text-xs text-gray-500 font-medium">{dayNames[i]}</div>
              <div className={`font-bold text-lg ${isToday?'text-blue-700':'text-gray-800'}`}>{date.getDate()}</div>
              {dp.length>0&&<div className="text-xs text-emerald-600 font-semibold">{dp.length} PO{dp.length>1?'s':''}</div>}
            </div>);
          })}
        </div>
        <div className="space-y-4 max-h-[500px] overflow-y-auto">
          {groups.map(g=>{ const pos=weekPOs.filter(p=>getColorCode(p).label===g.label); if(!pos.length)return null; return(
            <div key={g.label}>
              <h3 className={`font-semibold flex items-center gap-2 mb-2 ${g.color}`}>{g.icon} {g.label} ({pos.length})</h3>
              <div className="space-y-2">{pos.map(po=><POCard key={po.po_id} po={po}/>)}</div>
            </div>
          );})}
          {weekPOs.length===0&&<p className="text-gray-500 text-center py-8">No deliveries this week</p>}
        </div>
      </div>
    );
  };

  // ── Main render ────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-100" style={{paddingBottom: dockMinimized?'48px':dockExpanded?'220px':'48px'}}>
      <div className="max-w-7xl mx-auto p-4">

        {/* HEADER */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-4">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-500 p-3 rounded-lg text-white"><Icon.Truck/></div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Inbound Receiving Calendar</h1>
                <div className="flex items-center gap-2 text-sm flex-wrap">
                  <span className="text-gray-500">{filteredPOs.length} orders</span>
                  <span className="text-gray-300">•</span>
                  {isLive
                    ? <span className="text-emerald-600 flex items-center gap-1 font-medium"><Icon.Check/> Live from NetSuite</span>
                    : <span className="text-amber-600 font-medium">⚠ Demo Mode</span>}
                  <span className="text-gray-300">•</span>
                  <span className="flex items-center gap-1.5 text-emerald-600 font-medium">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full inline-block" style={{animation:'pulse 2s infinite'}}></span>
                    Real-time sync
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {autoRefresh&&nextRefresh&&<div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded"><Icon.Refresh/>{nextRefresh.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</div>}
              <button onClick={()=>setShowSettings(!showSettings)} className={`p-2 rounded-lg ${showSettings?'bg-emerald-100':'bg-gray-100 hover:bg-gray-200'}`}><Icon.Settings/></button>
              <button onClick={()=>setShowNotifPanel(!showNotifPanel)} className="relative p-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
                <Icon.Bell/>
                {notifications.length>0&&<span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{Math.min(notifications.length,9)}</span>}
              </button>
              <button onClick={()=>setShowFilters(!showFilters)} className={`p-2 rounded-lg ${showFilters?'bg-emerald-100':'bg-gray-100 hover:bg-gray-200'}`}><Icon.Filter/></button>
              <button onClick={exportToCSV} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg"><Icon.Download/></button>
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button onClick={()=>setView('calendar')} className={`px-3 py-1 text-sm rounded ${view==='calendar'?'bg-white shadow':''}`}>Month</button>
                <button onClick={()=>{if(!selectedWeek)setSelectedWeek(getWeekStart(new Date()));setView('week');}} className={`px-3 py-1 text-sm rounded ${view==='week'?'bg-white shadow':''}`}>Week</button>
                <button onClick={()=>setView('list')} className={`px-3 py-1 text-sm rounded ${view==='list'?'bg-white shadow':''}`}>List</button>
              </div>
              <button onClick={loadFromNetSuite} disabled={loading} className="px-3 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium disabled:opacity-50 flex items-center gap-1.5">
                <span className={loading?'animate-spin':''} style={{display:'inline-block'}}><Icon.Refresh/></span> Refresh
              </button>
            </div>
          </div>

          {showSettings&&(
            <div className="p-3 bg-gray-50 rounded-lg mb-3 flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={autoRefresh} onChange={e=>setAutoRefresh(e.target.checked)} className="w-4 h-4"/><span className="text-sm">Auto-refresh POs hourly</span></label>
              <span className="text-xs text-gray-500">Assignments sync instantly via Supabase</span>
            </div>
          )}

          {showFilters&&(
            <div className="grid grid-cols-4 gap-3 p-3 bg-gray-50 rounded-lg mb-3">
              <select value={filters.vendor} onChange={e=>setFilters(f=>({...f,vendor:e.target.value}))} className="text-sm border rounded px-2 py-1.5 bg-white">
                <option value="">All Vendors</option>{vendors.map(v=><option key={v} value={v}>{v}</option>)}
              </select>
              <input type="date" value={filters.dateFrom} onChange={e=>setFilters(f=>({...f,dateFrom:e.target.value}))} className="text-sm border rounded px-2 py-1.5"/>
              <input type="date" value={filters.dateTo}   onChange={e=>setFilters(f=>({...f,dateTo:e.target.value}))}   className="text-sm border rounded px-2 py-1.5"/>
              <button onClick={()=>setFilters({vendor:'',dateFrom:'',dateTo:''})} className="text-sm text-gray-600 hover:text-gray-800">Clear</button>
            </div>
          )}

          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Icon.Search/></span>
            <input type="text" placeholder="Search PO#, vendor, or memo..." value={searchTerm} onChange={e=>setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"/>
          </div>
          {error&&<div className="mt-3 p-3 bg-amber-50 text-amber-700 rounded-lg flex items-center gap-2 text-sm">⚠ {error}</div>}
        </div>

        {/* WEEK PRIORITY DROPDOWN */}
        <div className="mb-4" ref={weekDropdownRef}>
          <button onClick={()=>setWeekDropdownOpen(o=>!o)}
            className="w-full flex items-center justify-between bg-white rounded-xl shadow-md px-4 py-3 hover:bg-gray-50 transition-colors border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-500 p-2 rounded-lg text-white"><Icon.Zap/></div>
              <div className="text-left">
                <div className="font-semibold text-gray-800 text-sm">Week Priority View</div>
                <div className="text-xs text-gray-500">{ddLabel} · {ddPOs.length} POs</div>
              </div>
              <div className="flex items-center gap-1.5 ml-2">
                {[{label:'Appointment',icon:'📅',c:'bg-purple-100 text-purple-700'},{label:'Priority Receiving',icon:'🔴',c:'bg-red-100 text-red-700'},{label:'Backorder',icon:'🟠',c:'bg-orange-100 text-orange-700'},{label:'PIP / Rockland',icon:'🔵',c:'bg-blue-100 text-blue-700'}].map(t=>{
                  const cnt=ddPOs.filter(p=>getColorCode(p).label===t.label).length;
                  if(!cnt)return null;
                  return<span key={t.label} className={`text-xs px-2 py-0.5 rounded-full font-semibold ${t.c}`}>{t.icon} {cnt}</span>;
                })}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <button onClick={e=>{e.stopPropagation();const w=new Date(dropdownWeek);w.setDate(w.getDate()-7);setWeekDropdownWeek(w);}} className="p-1 hover:bg-gray-200 rounded"><Icon.ChevLeft/></button>
                <button onClick={e=>{e.stopPropagation();const w=new Date(dropdownWeek);w.setDate(w.getDate()+7);setWeekDropdownWeek(w);}} className="p-1 hover:bg-gray-200 rounded"><Icon.ChevRight/></button>
              </div>
              {weekDropdownOpen?<Icon.ChevUp/>:<Icon.ChevDown/>}
            </div>
          </button>

          {weekDropdownOpen&&(
            <div className="bg-white border border-gray-200 rounded-b-xl shadow-xl -mt-1 overflow-hidden">
              <div className="grid grid-cols-7 border-b border-gray-100 bg-gray-50">
                {getWeekDates(dropdownWeek).map((date,i)=>{
                  const dp=ddPOs.filter(p=>p.dayOfWeek.toDateString()===date.toDateString());
                  const isToday=date.toDateString()===new Date().toDateString();
                  return(<div key={i} className={`text-center py-2 border-r border-gray-100 last:border-r-0 ${isToday?'bg-blue-50':''}`}>
                    <div className="text-xs text-gray-400 font-medium">{dayNames[i]}</div>
                    <div className={`text-sm font-bold ${isToday?'text-blue-600':'text-gray-700'}`}>{date.getDate()}</div>
                    {dp.length>0&&<div className="text-xs text-emerald-600 font-semibold">{dp.length}</div>}
                  </div>);
                })}
              </div>
              <div className="p-4 max-h-96 overflow-y-auto space-y-4">
                {[{label:'Appointment',icon:'📅',hdr:'bg-purple-50 text-purple-800 border-purple-200'},{label:'Priority Receiving',icon:'🔴',hdr:'bg-red-50 text-red-800 border-red-200'},{label:'Backorder',icon:'🟠',hdr:'bg-orange-50 text-orange-800 border-orange-200'},{label:'PIP / Rockland',icon:'🔵',hdr:'bg-blue-50 text-blue-800 border-blue-200'},{label:'Standard',icon:'⚪',hdr:'bg-gray-50 text-gray-700 border-gray-200'}].map(g=>{
                  const pos=ddPOs.filter(p=>getColorCode(p).label===g.label);
                  if(!pos.length)return null;
                  return(<div key={g.label}>
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border mb-2 ${g.hdr}`}>
                      <span>{g.icon}</span><span className="font-semibold text-sm">{g.label}</span><span className="ml-auto text-xs font-bold">{pos.length}</span>
                    </div>
                    <div className="space-y-1.5">{pos.map(po=><POCard key={po.po_id} po={po} compact/>)}</div>
                  </div>);
                })}
                {ddPOs.length===0&&<p className="text-center text-gray-400 py-6 text-sm">No deliveries this week</p>}
              </div>
              <div className="border-t border-gray-100 px-4 py-2 bg-gray-50 flex justify-end">
                <button onClick={()=>{setSelectedWeek(dropdownWeek);setView('week');setWeekDropdownOpen(false);}} className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">Open full week view →</button>
              </div>
            </div>
          )}
        </div>

        {/* MAIN + SIDEBAR */}
        <div className="flex gap-4">
          <div className="flex-1">
            {view==='calendar'&&(
              <div className="bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <button onClick={()=>navigateMonth(-1)} className="p-2 hover:bg-gray-100 rounded-lg"><Icon.ChevLeft/></button>
                  <h2 className="text-lg font-semibold">{months[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
                  <button onClick={()=>navigateMonth(1)} className="p-2 hover:bg-gray-100 rounded-lg"><Icon.ChevRight/></button>
                </div>
                <p className="text-xs text-gray-400 text-center mb-2">Double-click a day to open that week</p>
                <div className="grid grid-cols-7 gap-1">
                  {dayNames.map(d=><div key={d} className="text-center py-2 font-semibold text-gray-500 text-xs">{d}</div>)}
                  {renderCalendar()}
                </div>
              </div>
            )}
            {view==='week'&&renderWeekView()}
            {view==='list'&&(
              <div className="bg-white rounded-xl shadow-lg p-4">
                <h2 className="text-lg font-semibold mb-4">All Open POs ({filteredPOs.length})</h2>
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {filteredPOs.sort((a,b)=>getColorCode(a).priority-getColorCode(b).priority).map(po=><POCard key={po.po_id} po={{...po,dayOfWeek:new Date(parseDate(po.expected_date))}}/>)}
                </div>
              </div>
            )}
          </div>

          <div className="w-64 space-y-4 shrink-0">
            <div className="bg-white rounded-xl shadow-lg p-4">
              <h3 className="font-semibold mb-3 text-sm">📋 Legend</h3>
              <div className="space-y-1.5">
                {Object.values(colorCodes).map(code=>(
                  <div key={code.label} className={`flex items-center gap-2 p-1.5 rounded border-l-4 ${code.bg} ${code.border}`}>
                    <span>{code.icon}</span><span className={`text-xs font-medium ${code.text}`}>{code.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-4">
              <h3 className="font-semibold mb-3 text-sm flex items-center gap-1.5"><Icon.User/> Team</h3>
              <div className="space-y-1.5">
                {teamMembers.map(m=>{
                  const count=Object.values(selectedAssignees).filter(a=>a===m.id).length;
                  return(<div key={m.id} className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-50">
                    <div className={`w-7 h-7 ${m.color} rounded-full flex items-center justify-center text-white text-xs font-bold`}>{m.initials}</div>
                    <div className="flex-1 min-w-0"><div className="text-xs font-medium truncate">{m.name}</div><div className="text-xs text-gray-400">{m.role}</div></div>
                    {count>0&&<span className="bg-emerald-100 text-emerald-700 text-xs px-1.5 py-0.5 rounded-full font-semibold">{count}</span>}
                  </div>);
                })}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-4">
              <h3 className="font-semibold mb-3 text-sm">Summary</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  {v:filteredPOs.length,                                                    label:'Open',      bg:'bg-emerald-50', color:'text-emerald-600'},
                  {v:Object.keys(selectedAssignees).length,                                 label:'Assigned',  bg:'bg-gray-100',   color:'text-gray-600'},
                  {v:filteredPOs.filter(p=>getColorCode(p).label==='Appointment').length,   label:'📅 Appts',  bg:'bg-purple-50',  color:'text-purple-600'},
                  {v:filteredPOs.filter(p=>getColorCode(p).label==='Priority Receiving').length, label:'🔴 Priority',bg:'bg-red-50', color:'text-red-600'},
                  {v:filteredPOs.filter(p=>getColorCode(p).label==='Backorder').length,     label:'🟠 Backord', bg:'bg-orange-50', color:'text-orange-600'},
                  {v:filteredPOs.filter(p=>getColorCode(p).label==='PIP / Rockland').length,label:'🔵 PIP/Rock',bg:'bg-blue-50',  color:'text-blue-600'},
                ].map(s=>(
                  <div key={s.label} className={`${s.bg} p-2 rounded-lg text-center`}>
                    <div className={`text-xl font-bold ${s.color}`}>{s.v}</div>
                    <div className="text-xs text-gray-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {selectedDate&&view==='calendar'&&(
              <div className="bg-white rounded-xl shadow-lg p-4">
                <h3 className="font-semibold mb-2 text-sm">{months[currentDate.getMonth()]} {selectedDate.day}</h3>
                {selectedDate.pos.length===0?<p className="text-gray-400 text-xs">No deliveries</p>:(
                  <div className="space-y-1.5 max-h-40 overflow-y-auto">
                    {selectedDate.pos.map(po=>{const cc=getColorCode(po);return(
                      <div key={po.po_id} className={`border-l-4 pl-2 py-1 rounded-r ${cc.border} ${cc.bg}`}>
                        <div className="text-xs font-semibold">#{po.po_number} {cc.icon}</div>
                        <div className="text-xs text-gray-500 truncate">{po.vendor_name}</div>
                      </div>
                    );})}
                  </div>
                )}
                <button onClick={()=>handleWeekClick(selectedDate.day)} className="mt-2 w-full text-xs bg-emerald-100 text-emerald-700 py-1.5 rounded-lg hover:bg-emerald-200">View Week →</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* TODAY'S DOCK */}
      <div className="fixed bottom-0 left-0 right-0 z-40 shadow-2xl">
        <div onClick={()=>{ if(dockMinimized){setDockMinimized(false);setDockExpanded(true);}else setDockExpanded(e=>!e); }}
          className={`flex items-center justify-between px-4 py-2 cursor-pointer select-none ${todayPOs.length>0?'bg-emerald-600':'bg-gray-700'}`}>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-white"><Icon.Clock/><span className="font-bold text-sm">Today — {new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</span></div>
            {todayPOs.length>0
              ? <div className="flex items-center gap-2 flex-wrap">
                  <span className="bg-white text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full">{todayPOs.length} deliveries</span>
                  {todayPOs.filter(p=>getColorCode(p).label==='Appointment').length>0&&<span className="bg-purple-200 text-purple-800 text-xs font-bold px-2 py-0.5 rounded-full">📅 {todayPOs.filter(p=>getColorCode(p).label==='Appointment').length} appt</span>}
                  {todayPOs.filter(p=>getColorCode(p).label==='Priority Receiving').length>0&&<span className="bg-red-200 text-red-800 text-xs font-bold px-2 py-0.5 rounded-full">🔴 {todayPOs.filter(p=>getColorCode(p).label==='Priority Receiving').length} priority</span>}
                  {todayPOs.filter(p=>getColorCode(p).label==='Backorder').length>0&&<span className="bg-orange-200 text-orange-800 text-xs font-bold px-2 py-0.5 rounded-full">🟠 {todayPOs.filter(p=>getColorCode(p).label==='Backorder').length} BO</span>}
                </div>
              : <span className="text-gray-300 text-xs">No deliveries scheduled today</span>}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={e=>{e.stopPropagation();setDockMinimized(m=>!m);setDockExpanded(false);}} className="text-white opacity-70 hover:opacity-100 text-xs px-2 py-1 rounded border border-white border-opacity-30">{dockMinimized?'Expand':'Minimize'}</button>
            <span className="text-white opacity-70">{dockExpanded&&!dockMinimized?<Icon.ChevDown/>:<Icon.ChevUp/>}</span>
          </div>
        </div>
        {!dockMinimized&&dockExpanded&&(
          <div className="bg-white border-t-2 border-gray-200 overflow-x-auto" style={{maxHeight:'160px'}}>
            {todayPOs.length===0
              ? <div className="flex items-center justify-center h-20 text-gray-400 text-sm gap-2"><Icon.Check/> All clear — no inbound deliveries today</div>
              : <div className="flex gap-3 p-3 min-w-max">
                  {todayPOs.map(po=>{
                    const cc=getColorCode(po);
                    const assignee=teamMembers.find(t=>t.id===selectedAssignees[po.po_id]);
                    return(
                      <div key={po.po_id} className={`border-l-4 rounded-xl px-3 py-2.5 shrink-0 w-56 shadow-sm ${cc.bg} ${cc.border}`}>
                        <div className="flex items-start justify-between gap-1 mb-1">
                          <div>
                            <div className="flex items-center gap-1.5"><span className="font-bold text-gray-800 text-sm">#{po.po_number}</span><span>{cc.icon}</span></div>
                            <div className="text-xs text-gray-600 truncate max-w-[140px]">{po.vendor_name}</div>
                          </div>
                          <Avatar member={assignee} />
                        </div>
                        {po.classification&&<div className="text-xs font-semibold text-purple-700 truncate mb-0.5">{po.classification}</div>}
                        {po.memo&&<div className="text-xs text-gray-400 truncate">{po.memo}</div>}
                        <AssignSelect poId={po.po_id} compact />
                      </div>
                    );
                  })}
                </div>
            }
          </div>
        )}
      </div>

      {/* NOTIFICATIONS */}
      {showNotifPanel&&(
        <div className="fixed right-4 top-20 w-80 bg-white rounded-xl shadow-2xl border z-50">
          <div className="p-3 border-b flex justify-between items-center bg-gray-50 rounded-t-xl">
            <span className="font-semibold text-sm">Notifications</span>
            <button onClick={()=>setShowNotifPanel(false)}><Icon.X/></button>
          </div>
          <div className="max-h-72 overflow-y-auto">
            {notifications.length===0
              ? <p className="p-4 text-gray-400 text-sm text-center">No notifications</p>
              : notifications.map(n=>(
                <div key={n.id} className="p-3 border-b hover:bg-gray-50 text-sm">
                  <div className="flex items-center gap-2">
                    {n.type==='email'?<Icon.Mail/>:n.type==='sync'?<span className="text-emerald-500">⟳</span>:<Icon.Check/>}
                    <span className="text-gray-700">{n.message}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">{n.time.toLocaleTimeString()}</div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* EMAIL MODAL */}
      {emailModal&&(
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-96 shadow-2xl">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2"><span className="text-emerald-500"><Icon.Mail/></span> Send Notification</h3>
            <div className="space-y-2 mb-3">
              <div className="text-sm"><span className="text-gray-500">To: </span><span className="font-medium">{emailModal.person.name}</span></div>
              <div className="text-sm"><span className="text-gray-500">PO: </span><span className="font-medium">#{emailModal.po.po_number} — {emailModal.po.vendor_name}</span></div>
            </div>
            <textarea id="emailMsg" className="w-full border rounded-lg p-2 text-sm" rows="5"
              defaultValue={`Hi ${emailModal.person.name.split(' ')[0]},\n\nYou've been assigned PO#${emailModal.po.po_number} from ${emailModal.po.vendor_name}.\n\nExpected: ${emailModal.po.expected_date}\n${emailModal.po.memo?`Notes: ${emailModal.po.memo}\n`:''}${emailModal.po.tracking?`Tracking: ${emailModal.po.tracking}\n`:''}\nPlease confirm receipt when it arrives.\n\nThanks!`}/>
            <div className="flex gap-2 mt-4">
              <button onClick={()=>{
                const msg=document.getElementById('emailMsg').value;
                window.open(`mailto:${emailModal.person.email}?subject=${encodeURIComponent(`PO#${emailModal.po.po_number} - ${emailModal.po.vendor_name} Assignment`)}&body=${encodeURIComponent(msg)}`,'_blank');
                setEmailModal(null);
              }} className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg text-sm font-medium">Send Email</button>
              <button onClick={()=>setEmailModal(null)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm">Skip</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}