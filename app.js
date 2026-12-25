(() => {
  'use strict';

  const STORAGE_KEY = 'elevator_inspector_v1';
  const DRAFT_KEY = 'elevator_inspector_draft_v1';

  const EQUIP_LABELS = {
    elevator: '电梯',
    vehicle: '厂车',
    crane: '起重'
  };

  const UNIT_LABEL_PLACEHOLDERS = {
    elevator: '如：1号梯、南梯（选填）',
    vehicle: '如：1#叉车、车间2号车（选填）',
    crane: '如：东跨10t行车、1#门吊（选填）'
  };

  const CATEGORIES = ['直梯', '扶梯', '杂物'];
  const INSPECTION_TAGS = ['监督', '定期', '15年以上'];
  const FLOOR_START_QUICK = ['-3', '-2', '-1', '1', '2'];
  const BRAND_OPTIONS = ['日立', '东芝', '西奥', '森赫', '三菱', '奥的斯', '通力', '迅达', '蒂森'];
  const FEATURE_OPTIONS = ['有安全窗', '无安全窗', '夹绳器', '旁路', '自动救援', '防扒开电气', '有防爬', '无防爬'];

  const STRAIGHT_TABLE_ROWS = [
    {
      label: '机房',
      field: 'machineRoomType',
      cols: 2,
      options: [
        { value: '有机房', label: '有机房' },
        { value: '无机房', label: '无机房' }
      ]
    },
    {
      label: '用途',
      field: 'usageType',
      cols: 2,
      options: [
        { value: '客梯', label: '客梯' },
        { value: '货梯', label: '货梯' }
      ]
    },
    {
      label: '曳引型式',
      field: 'tractionType',
      cols: 2,
      options: [
        { value: '钢丝绳', label: '钢丝绳' },
        { value: '钢带', label: '钢带' }
      ]
    },
    {
      label: '紧急电动',
      field: 'emergencyOps',
      cols: 2,
      options: [
        { value: '有紧急', label: '有' },
        { value: '无紧急', label: '无' }
      ]
    },
    {
      label: '制动器',
      field: 'brakeType',
      cols: 2,
      options: [
        { value: '鼓式', label: '鼓式' },
        { value: '非鼓式', label: '非鼓式' }
      ]
    },
    {
      label: '盘车装置',
      field: 'handwheel',
      cols: 3,
      options: [
        { value: '有盘车轮', label: '有盘车' },
        { value: '无盘车轮', label: '无盘车' },
        { value: '盘车无电气', label: '无电气' }
      ]
    },
    {
      label: '反绳轮',
      field: 'sheaveMaterial',
      cols: 3,
      options: [
        { value: '金属反绳轮', label: '金属' },
        { value: '非金属反绳轮', label: '非金属' },
        { value: '直吊', label: '直吊' }
      ]
    },
    {
      label: '对重',
      field: 'counterweightMaterial',
      cols: 2,
      options: [
        { value: '金属对重', label: '金属' },
        { value: '非金属对重', label: '非金属' }
      ]
    },
    {
      label: '补偿链',
      field: 'compensation',
      cols: 2,
      options: [
        { value: '有补偿', label: '有' },
        { value: '无补偿', label: '无' }
      ]
    },
    {
      label: '缓冲器',
      field: 'buffer',
      cols: 3,
      options: [
        { value: '液压', label: '液压' },
        { value: '聚脂', label: '聚脂' },
        { value: '弹簧', label: '弹簧' }
      ]
    },
    {
      label: '门锁',
      field: 'carDoorLock',
      cols: 2,
      options: [
        { value: '轿门锁', label: '轿门锁' },
        { value: '开门限制', label: '开门限制' }
      ]
    }
  ];

  const ESCALATOR_TABLE_ROWS = [
    { label: '盘车装置', yes: '盘车可拆卸', no: '盘车不可拆卸', yesText: '可拆卸', noText: '不可拆卸' },
    { label: '检修盖板', yes: '检修盖板有电气安全', no: '检修盖板无电气安全', yesText: '有电气安全', noText: '无电气安全' },
    { label: '防护挡板(防碰)', yes: '有防护挡板', no: '无防护挡板', yesText: '有', noText: '无' },
    { label: '防爬装置', yes: '有防爬装置', no: '无防爬装置', yesText: '有', noText: '无' },
    { label: '阻挡装置', yes: '有阻挡装置', no: '无阻挡装置', yesText: '有', noText: '无' },
    { label: '围裙板防夹', yes: '有围裙板防夹', no: '无围裙板防夹', yesText: '有', noText: '无' },
    { label: '附加制动器', yes: '有附加制动器', no: '无附加制动器', yesText: '有', noText: '无' },
    { label: '运行试验', yes: '自动运行', no: '非自动运行', yesText: '自动运行', noText: '非自动运行' }
  ];

  const DUMBWAITER_ENTRY_ROWS = [
    { label: '机房', yes: '机房可进入', no: '机房不可进入', yesText: '可进入', noText: '不可进入' },
    { label: '轿顶', yes: '轿顶可进入', no: '轿顶不可进入', yesText: '可进入', noText: '不可进入' },
    { label: '井道', yes: '井道可进入', no: '井道不可进入', yesText: '可进入', noText: '不可进入' },
    { label: '底坑', yes: '底坑可进入', no: '底坑不可进入', yesText: '可进入', noText: '不可进入' }
  ];

  const DUMBWAITER_SAFETY_ROWS = [
    { label: '对重安全钳', yes: '有对重安全钳', no: '无对重安全钳', yesText: '有', noText: '无' },
    { label: '轿厢安全钳', yes: '有轿厢安全钳', no: '无轿厢安全钳', yesText: '有', noText: '无' }
  ];

  const VEHICLE_BASIC_ROWS = [
    {
      label: '类别',
      field: 'vehicleCategory',
      cols: 2,
      options: [
        { value: '机动工业车辆', label: '机动工业车辆' },
        { value: '非公路用旅游观光车辆', label: '非公路观光车' }
      ]
    },
    {
      label: '检验类别',
      field: 'vehicleInspectionType',
      cols: 2,
      options: [
        { value: '定期', label: '定期' },
        { value: '首检', label: '首检' }
      ]
    },
    {
      label: '动力方式',
      field: 'vehiclePower',
      cols: 2,
      options: [
        { value: '内燃', label: '内燃' },
        { value: '电动', label: '电动' }
      ]
    },
    {
      label: '传动方式',
      field: 'vehicleTransmission',
      cols: 3,
      options: [
        { value: '液压', label: '液压' },
        { value: '液力', label: '液力' },
        { value: '机械', label: '机械' }
      ]
    },
    {
      label: '车架结构',
      field: 'vehicleFrame',
      cols: 2,
      options: [
        { value: '三点', label: '三点' },
        { value: '四点', label: '四点' }
      ]
    }
  ];

  const VEHICLE_CLAUSES = [
    {
      code: '2.9.1',
      iceOnly: true,
      short: '静压传动制动状态启动',
      full: '静压传动叉车，只有处于制动状态时才能启动发动机；'
    },
    {
      code: '2.9.2',
      iceOnly: true,
      short: '机械/液力内燃防接合启动',
      full: '机械传动和液力传动的内燃叉车，应当配备在传动装置处于接合状态时，能防止发动机启动的装置'
    },
    {
      code: '2.9.3',
      iceOnly: false,
      short: '传动系统运转平稳无异响',
      full: '传动系统及其零部件运转平稳，不应当有异常声响'
    },
    {
      code: '2.9.4',
      iceOnly: true,
      short: '变速箱无脱挡串挡、倒挡可靠',
      full: '变速箱不应当有自动脱挡、串挡现象，运行正常，倒挡可靠'
    },
    {
      code: '2.9.5',
      iceOnly: true,
      short: '离合器分离彻底接合平稳',
      full: '离合器应当分离彻底，接合平稳，工作时无异响、抖动和不正常打滑等现象'
    },
    {
      code: '2.16.10',
      iceOnly: false,
      short: '挡货架开口一尺寸≤150mm',
      full: '挡货架上开口的两个尺寸中应当有一个不大于150mm'
    },
    {
      code: '2.17.1',
      iceOnly: false,
      short: '司机坐(站)姿状态感知系统',
      full: '乘驾式电动叉车、电液换向的乘驾式内燃平衡重式叉车、电液换向的乘驾式内燃侧面式叉车应当设置司机坐（站）姿状态感知系统，当司机不在正常操作位置时，车辆不能进行动力运行，即使操纵载荷装卸控制装置，也不应当出现门架的倾斜和货叉架的移动；当司机回到正常操作位置，但没有进行额外操作时，动力运行、门架的倾斜和货叉架的移动均不应当自动发生'
    },
    {
      code: '2.17.2',
      iceOnly: false,
      short: '司机权限信息采集器有效',
      full: '应当设置符合本标准的司机权限信息采集器，验证司机权限信息采集器是否有效，当该采集器失效、拆除或者司机信息不正确时，车辆不能启动'
    }
  ];

  const CRANE_TABLE_ROWS = [
    {
      label: '门/梯/走台栏杆',
      field: 'craneDoorWalkway',
      cols: 2,
      options: [
        { value: '无门梯走台栏杆', label: '无' },
        { value: '有门梯走台栏杆', label: '有' }
      ]
    },
    {
      label: '制动器',
      field: 'craneBrake',
      cols: 2,
      options: [
        { value: '三合一', label: '三合一' },
        { value: '独立制动器', label: '独立制动器' }
      ]
    },
    {
      label: '操作方式',
      field: 'craneControl',
      cols: 3,
      options: [
        { value: '司机室', label: '司机室' },
        { value: '遥控', label: '遥控' },
        { value: '司机室+遥控', label: '司机室+遥控' }
      ]
    },
    {
      label: '联锁保护',
      field: 'craneInterlock',
      cols: 2,
      options: [
        { value: '无联锁保护', label: '无' },
        { value: '有联锁保护', label: '有' }
      ]
    },
    {
      label: '抗风防滑装置',
      field: 'craneAntiWind',
      cols: 2,
      options: [
        { value: '无抗风防滑', label: '无' },
        { value: '有抗风防滑', label: '有' }
      ]
    },
    {
      label: '防碰撞装置',
      field: 'craneAntiCollision',
      cols: 2,
      options: [
        { value: '无防碰撞装置', label: '无' },
        { value: '有防碰撞装置', label: '有' }
      ]
    },
    {
      label: '供电方式',
      field: 'cranePower',
      cols: 2,
      options: [
        { value: '滑触线', label: '滑触线' },
        { value: '电缆', label: '电缆' }
      ]
    },
    {
      label: '安全监控系统',
      field: 'craneMonitor',
      cols: 2,
      options: [
        { value: '无安全监控', label: '无' },
        { value: '有安全监控', label: '有' }
      ]
    },
    {
      label: '悬臂（门式）',
      field: 'craneCantilever',
      cols: 2,
      options: [
        { value: '无悬臂', label: '无' },
        { value: '有悬臂', label: '有' }
      ]
    },
    {
      label: '防倾翻安全钩',
      field: 'craneAntiTip',
      cols: 2,
      options: [
        { value: '无防倾翻安全钩', label: '无' },
        { value: '有防倾翻安全钩', label: '有' }
      ]
    },
    {
      label: '照明设备',
      field: 'craneLighting',
      cols: 2,
      options: [
        { value: '无照明', label: '无' },
        { value: '有照明', label: '有' }
      ]
    }
  ];

  const DEFAULT_PRESETS = {
    maintenanceUnits: ['火炬弘德', '弘德机电', '嘉联', '华升', '安通达', '弘诚', '力德', '鸿发']
  };

  const MUTUAL_EXCLUSIVES = {
    '监督': '定期',
    '定期': '监督',
    '有安全窗': '无安全窗',
    '无安全窗': '有安全窗',
    '有防爬': '无防爬',
    '无防爬': '有防爬'
  };

  [...ESCALATOR_TABLE_ROWS, ...DUMBWAITER_ENTRY_ROWS, ...DUMBWAITER_SAFETY_ROWS].forEach((row) => {
    MUTUAL_EXCLUSIVES[row.yes] = row.no;
    MUTUAL_EXCLUSIVES[row.no] = row.yes;
  });

  let state = null;
  let hasLocalNotesBridge = false;
  let editorState = {
    mode: 'new', // 'new' | 'edit' | 'copy'
    editingId: null,
    dirty: false,
    floorStartNeg: false,
    unitMetaExpanded: false,
    expandedClauses: {},
    draft: null
  };
  let unitMetaTargetProject = '';
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function nowTimeHm() {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function formatLiveClock() {
    const d = new Date();
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${y}-${m}-${day} ${weekdays[d.getDay()]} ${hh}:${mm}`;
  }

  function updateLiveClock() {
    const el = $('liveDateTimeText');
    if (el) el.textContent = formatLiveClock();
  }

  function formatShortDate(iso) {
    if (!iso || !iso.includes('-')) return iso || '';
    const parts = iso.split('-');
    return `${parseInt(parts[1], 10)}.${parseInt(parts[2], 10)}`;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function createEmptyRecord(overrides = {}) {
    return {
      id: uid('rec'),
      equipmentType: 'elevator', // 'elevator' | 'vehicle' | 'crane'
      projectName: '',
      unitLabel: '',
      // Elevator
      elevatorCategory: '直梯', // '直梯' | '扶梯' | '杂物'
      machineRoomType: '',
      machineRoomMode: '',
      usageType: '',
      inspectionTags: [],
      inspectionNote: '',
      brand: '',
      floorStart: '',
      floorEnd: '',
      emergencyOps: '',
      brakeType: '',
      sheaveMaterial: '',
      carDoorLock: '',
      tractionType: '',
      safetyWindow: '',
      compensation: '',
      counterweightMaterial: '',
      buffer: '',
      handwheel: '',
      features: [],
      escalatorTags: [],
      dumbwaiterTags: [],
      // Vehicle
      vehicleCategory: '',
      vehicleModel: '',
      vehicleMfgDate: '',
      vehicleInspectionType: '',
      vehiclePower: '',
      vehicleTransmission: '',
      vehicleFrame: '',
      vehicleChecks: {},
      // Crane
      craneDoorWalkway: '',
      craneBrake: '',
      craneControl: '',
      craneInterlock: '',
      craneAntiWind: '',
      craneAntiCollision: '',
      cranePower: '',
      craneMonitor: '',
      craneCantilever: '',
      craneCantileverLeft: '',
      craneCantileverRight: '',
      craneAntiTip: '',
      craneLighting: '',
      // Common
      remark: '',
      photos: [],
      recordedAt: nowTimeHm(),
      createdAt: Date.now(),
      ...overrides
    };
  }

  function buildCopiedRecord(src) {
    const cloned = JSON.parse(JSON.stringify(src));
    cloned.id = uid('rec');
    cloned.unitLabel = '';
    cloned.remark = '';
    cloned.inspectionNote = '';
    cloned.vehicleChecks = {};
    cloned.vehicleMfgDate = '';
    cloned.photos = [];
    cloned.recordedAt = nowTimeHm();
    cloned.createdAt = Date.now();
    return cloned;
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.draft || typeof parsed.draft !== 'object') return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function persistDraft() {
    if (!editorState.dirty || !editorState.draft) return;
    if ($('editorView').classList.contains('hidden')) return;
    try {
      const ses = getActiveSession();
      const payload = {
        mode: editorState.mode,
        editingId: editorState.editingId,
        sessionId: ses ? ses.id : '',
        savedAt: nowTimeHm(),
        draft: editorState.draft,
        unitMetaDraft: {
          safetyManager: $('inpUnitSafetyMgr').value.trim(),
          maintenanceUnit: $('inpUnitMaint').value.trim()
        }
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  function clearDraft() {
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch (e) {}
  }

  function markDirtyAndPersist() {
    editorState.dirty = true;
    persistDraft();
  }

  function createBlankState() {
    const freshId = uid('ses');
    return {
      activeSessionId: freshId,
      demoBannerDismissed: true,
      customPresets: JSON.parse(JSON.stringify(DEFAULT_PRESETS)),
      sessions: [
        {
          id: freshId,
          date: todayIso(),
          maintenanceUnit: '',
          unitMeta: {},
          createdAt: Date.now(),
          records: []
        }
      ]
    };
  }

  function createDemoState() {
    const demoSessionId = uid('ses');
    return {
      activeSessionId: demoSessionId,
      demoBannerDismissed: false,
      customPresets: JSON.parse(JSON.stringify(DEFAULT_PRESETS)),
      sessions: [
        {
          id: demoSessionId,
          date: todayIso(),
          maintenanceUnit: '',
          unitMeta: {
            '财源居': { safetyManager: '张工', maintenanceUnit: '火炬弘德' }
          },
          createdAt: Date.now(),
          records: [
            createEmptyRecord({
              equipmentType: 'elevator',
              projectName: '财源居',
              unitLabel: '1号梯',
              elevatorCategory: '直梯',
              machineRoomType: '有机房',
              usageType: '客梯',
              inspectionTags: ['定期'],
              floorStart: '-2',
              floorEnd: '18',
              emergencyOps: '有紧急',
              brakeType: '鼓式',
              sheaveMaterial: '金属反绳轮',
              tractionType: '钢丝绳',
              counterweightMaterial: '非金属对重',
              buffer: '液压',
              handwheel: '有盘车轮',
              features: ['有安全窗'],
              recordedAt: '09:20'
            }),
            createEmptyRecord({
              equipmentType: 'vehicle',
              projectName: '宏达物流园',
              unitLabel: '2#叉车',
              vehicleCategory: '机动工业车辆',
              vehicleModel: 'CPC30',
              vehicleMfgDate: '2023.06',
              vehicleInspectionType: '定期',
              vehiclePower: '内燃',
              vehicleTransmission: '液力',
              vehicleFrame: '四点',
              vehicleChecks: {
                '2.9.1': 'na',
                '2.9.2': 'ok',
                '2.9.3': 'ok',
                '2.16.10': 'ok',
                '2.17.1': 'ok',
                '2.17.2': 'ok'
              },
              recordedAt: '10:40'
            }),
            createEmptyRecord({
              equipmentType: 'crane',
              projectName: '东岳机械厂',
              unitLabel: '东跨10t门吊',
              craneDoorWalkway: '有门梯走台栏杆',
              craneBrake: '三合一',
              craneControl: '司机室+遥控',
              craneInterlock: '有联锁保护',
              craneAntiWind: '有抗风防滑',
              craneAntiCollision: '有防碰撞装置',
              cranePower: '滑触线',
              craneMonitor: '无安全监控',
              craneCantilever: '有悬臂',
              craneCantileverLeft: '8',
              craneCantileverRight: '6',
              craneAntiTip: '有防倾翻安全钩',
              craneLighting: '有照明',
              recordedAt: '14:15'
            })
          ]
        }
      ]
    };
  }

  function migrateRecord(r, unitMetaMap) {
    const equipType = r.equipmentType || 'elevator';

    if (equipType === 'vehicle') {
      return createEmptyRecord({
        ...r,
        equipmentType: 'vehicle',
        vehicleChecks: r.vehicleChecks && typeof r.vehicleChecks === 'object' ? { ...r.vehicleChecks } : {}
      });
    }

    if (equipType === 'crane') {
      return createEmptyRecord({
        ...r,
        equipmentType: 'crane'
      });
    }

    // Migrate legacy elevator record
    let elevatorCategory = r.elevatorCategory || '直梯';
    let machineRoomType = r.machineRoomType || '';

    if (elevatorCategory === '有机房') {
      elevatorCategory = '直梯';
      machineRoomType = '有机房';
    } else if (elevatorCategory === '无机房') {
      elevatorCategory = '直梯';
      machineRoomType = '无机房';
    } else if (elevatorCategory === '杂物梯') {
      elevatorCategory = '杂物';
      machineRoomType = '';
    } else if (elevatorCategory === '扶梯') {
      machineRoomType = '';
    }

    const oldTags = Array.isArray(r.inspectionTags) ? [...r.inspectionTags] : [];
    let usageType = r.usageType || '';
    if (!usageType && oldTags.includes('货梯')) usageType = '货梯';

    const inspectionTags = [];
    const noteParts = r.inspectionNote ? [String(r.inspectionNote).trim()] : [];
    oldTags.forEach((t) => {
      if (t === '货梯') return;
      if (INSPECTION_TAGS.includes(t)) {
        if (!inspectionTags.includes(t)) inspectionTags.push(t);
      } else if (t && !noteParts.includes(t)) {
        noteParts.push(t);
      }
    });

    let sheaveMaterial = r.sheaveMaterial || '';
    if (!sheaveMaterial && r.counterweight) {
      if (r.counterweight === '金属') sheaveMaterial = '金属反绳轮';
      else if (r.counterweight === '非金属') sheaveMaterial = '非金属反绳轮';
      else sheaveMaterial = r.counterweight;
    }

    const cwMat = r.counterweightMaterial === '全金属对重' ? '金属对重' : (r.counterweightMaterial || '');

    let tractionType = r.tractionType || '';
    const features = [];
    (Array.isArray(r.features) ? r.features : []).forEach((f) => {
      if (f === '钢带') {
        if (!tractionType) tractionType = '钢带';
      } else if (f === '直吊') {
        if (!sheaveMaterial) sheaveMaterial = '直吊';
      } else if (f === '有旁路') {
        features.push('旁路');
      } else if (f === '有自动救援') {
        features.push('自动救援');
      } else {
        features.push(f);
      }
    });
    if ((r.safetyWindow === '有安全窗' || r.safetyWindow === '无安全窗')
      && !features.includes('有安全窗')
      && !features.includes('无安全窗')) {
      features.push(r.safetyWindow);
    }

    const dumbwaiterTags = Array.isArray(r.dumbwaiterTags)
      ? r.dumbwaiterTags.map((t) => (t === '底坑不能进' ? '底坑不可进入' : t))
      : [];

    const escalatorMap = {
      '有防爬': '有防爬装置',
      '无防爬': '无防爬装置',
      '有防攀爬': '有防爬装置',
      '无防攀爬': '无防爬装置',
      '有防碰装置': '有防护挡板',
      '无防碰装置': '无防护挡板'
    };
    const escalatorTags = Array.isArray(r.escalatorTags)
      ? r.escalatorTags.map((t) => escalatorMap[t] || t)
      : [];

    const proj = (r.projectName || '').trim();
    const legacyMaint = (r.maintenanceUnit || '').trim();
    if (proj && legacyMaint && unitMetaMap) {
      if (!unitMetaMap[proj]) unitMetaMap[proj] = { safetyManager: '', maintenanceUnit: '' };
      if (!unitMetaMap[proj].maintenanceUnit) unitMetaMap[proj].maintenanceUnit = legacyMaint;
    }

    const remarkParts = [];
    if (Array.isArray(r.remarkTags) && r.remarkTags.length > 0) {
      remarkParts.push(r.remarkTags.join('，'));
    }
    if (r.remark && String(r.remark).trim()) {
      remarkParts.push(String(r.remark).trim());
    }

    return createEmptyRecord({
      ...r,
      equipmentType: 'elevator',
      elevatorCategory,
      machineRoomType,
      usageType,
      inspectionTags,
      inspectionNote: noteParts.join('、'),
      sheaveMaterial,
      counterweightMaterial: cwMat,
      tractionType,
      safetyWindow: '',
      features,
      dumbwaiterTags,
      escalatorTags,
      remark: remarkParts.join('，'),
      recordedAt: r.recordedAt || ''
    });
  }

  function normalizeState(raw) {
    if (!raw || !Array.isArray(raw.sessions) || raw.sessions.length === 0) {
      return createBlankState();
    }
    const presets = raw.customPresets || {};
    return {
      activeSessionId: raw.activeSessionId || raw.sessions[0].id,
      demoBannerDismissed: Boolean(raw.demoBannerDismissed),
      customPresets: {
        maintenanceUnits: Array.isArray(presets.maintenanceUnits) ? presets.maintenanceUnits : [...DEFAULT_PRESETS.maintenanceUnits]
      },
      sessions: raw.sessions.map((s, idx) => {
        const unitMeta = {};
        if (s.unitMeta && typeof s.unitMeta === 'object') {
          Object.keys(s.unitMeta).forEach((k) => {
            const m = s.unitMeta[k] || {};
            unitMeta[k] = {
              safetyManager: String(m.safetyManager || ''),
              maintenanceUnit: String(m.maintenanceUnit || '')
            };
          });
        }
        const records = Array.isArray(s.records) ? s.records.map((r) => migrateRecord(r, unitMeta)) : [];
        return {
          id: s.id || uid('ses'),
          date: s.date || todayIso(),
          maintenanceUnit: s.maintenanceUnit || '',
          unitMeta,
          createdAt: s.createdAt || (Date.now() + idx),
          records
        };
      })
    };
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const blank = createBlankState();
        saveState(blank);
        return blank;
      }
      return normalizeState(JSON.parse(saved));
    } catch (e) {
      return createBlankState();
    }
  }

  function saveState(nextState = state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (e) {
      showToast('本地存储空间不足，建议导出备份');
    }
  }

  function getActiveSession() {
    let ses = state.sessions.find((s) => s.id === state.activeSessionId);
    if (!ses && state.sessions.length > 0) {
      ses = state.sessions[0];
      state.activeSessionId = ses.id;
      saveState();
    }
    return ses;
  }

  function ensureTodaySession(notify = false) {
    const today = todayIso();
    const exists = state.sessions.some((s) => s.date === today);
    if (exists) return false;

    const newSes = {
      id: uid('ses'),
      date: today,
      maintenanceUnit: '',
      unitMeta: {},
      createdAt: Date.now(),
      records: []
    };
    state.sessions.unshift(newSes);
    state.activeSessionId = newSes.id;
    saveState();
    if (notify) {
      showToast(`已自动开启今日（${formatShortDate(today)}）空白日程`);
    }
    return true;
  }

  function getSessionsByDate(dateIso) {
    return state.sessions
      .filter((s) => s.date === dateIso)
      .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
  }

  function getUnitMetaForSession(session, projectName) {
    const key = (projectName || '').trim();
    if (!session || !key || !session.unitMeta) return { safetyManager: '', maintenanceUnit: '' };
    return session.unitMeta[key] || { safetyManager: '', maintenanceUnit: '' };
  }

  function getMergedDayUnitMeta(daySessions, projectName) {
    const key = (projectName || '').trim();
    let safetyManager = '';
    let maintenanceUnit = '';
    daySessions.forEach((s) => {
      const m = getUnitMetaForSession(s, key);
      if (!safetyManager && m.safetyManager) safetyManager = m.safetyManager;
      if (!maintenanceUnit && m.maintenanceUnit) maintenanceUnit = m.maintenanceUnit;
    });
    return { safetyManager, maintenanceUnit };
  }

  function formatFloorLabel(val) {
    const str = String(val == null ? '' : val).trim();
    if (!str) return '';
    return str.startsWith('-') ? `负${str.slice(1)}` : str;
  }

  function formatFloorRange(start, end) {
    const s = formatFloorLabel(start);
    const e = formatFloorLabel(end);
    if (s && e) return `${s}到${e}`;
    if (s) return `${s}层起`;
    if (e) return `到${e}层`;
    return '';
  }

  function formatRecordText(r) {
    const tokens = [];
    const push = (val) => {
      if (val && String(val).trim()) tokens.push(String(val).trim());
    };

    if (r.equipmentType === 'vehicle') {
      const head = ['[厂车]', r.unitLabel].filter(Boolean).join(' ');
      tokens.push(head);
      push(r.vehicleCategory);
      push(r.vehicleModel);
      if (r.vehicleMfgDate) push(`制造:${r.vehicleMfgDate}`);
      push(r.vehicleInspectionType);
      push(r.vehiclePower);
      push(r.vehicleTransmission);
      push(r.vehicleFrame);
      const checks = r.vehicleChecks || {};
      VEHICLE_CLAUSES.forEach((c) => {
        const st = checks[c.code];
        if (st === 'ok') push(`${c.code}✓`);
        else if (st === 'na') push(`${c.code}不适用`);
      });
      push(r.remark);
      return tokens.join('，');
    }

    if (r.equipmentType === 'crane') {
      const head = ['[起重]', r.unitLabel].filter(Boolean).join(' ');
      tokens.push(head);
      push(r.craneDoorWalkway);
      push(r.craneBrake);
      push(r.craneControl);
      push(r.craneInterlock);
      push(r.craneAntiWind);
      push(r.craneAntiCollision);
      push(r.cranePower);
      push(r.craneMonitor);
      if (r.craneCantilever === '有悬臂') {
        const l = (r.craneCantileverLeft || '').trim();
        const right = (r.craneCantileverRight || '').trim();
        if (l || right) {
          push(`悬臂${l || '?'}m/${right || '?'}m`);
        } else {
          push('有悬臂');
        }
      } else if (r.craneCantilever) {
        push(r.craneCantilever);
      }
      push(r.craneAntiTip);
      push(r.craneLighting);
      push(r.remark);
      return tokens.join('，');
    }

    // Elevator
    const cat = r.elevatorCategory || '直梯';
    const tagPrefix = cat === '杂物' ? '[杂物]' : `[${cat}]`;
    const head = [tagPrefix, r.unitLabel].filter(Boolean).join(' ');
    tokens.push(head);

    if (cat === '直梯') {
      const mr = r.machineRoomType || '';
      const baseType = `${mr}${r.usageType || ''}`;
      if (mr === '有机房' && r.machineRoomMode) {
        push(`${baseType}（${r.machineRoomMode}）`);
      } else if (baseType) {
        push(baseType);
      }
    }

    (r.inspectionTags || []).forEach(push);
    push(r.inspectionNote);
    push(r.brand);

    if (cat !== '扶梯') {
      push(formatFloorRange(r.floorStart, r.floorEnd));
    }

    if (cat === '直梯') {
      const hidden = getHiddenStraightFields(r);
      push(r.tractionType);
      push(r.emergencyOps);
      push(r.brakeType);
      if (!hidden.has('handwheel')) push(r.handwheel);
      if (!hidden.has('sheaveMaterial')) push(r.sheaveMaterial);
      push(r.counterweightMaterial);
      if (!hidden.has('compensation')) push(r.compensation);
      push(r.buffer);
      if (!hidden.has('carDoorLock')) push(r.carDoorLock);
      const feats = Array.isArray(r.features) ? r.features : [];
      if (r.safetyWindow && !feats.includes(r.safetyWindow)) {
        push(r.safetyWindow);
      }
      feats.forEach(push);
    } else if (cat === '扶梯') {
      (r.escalatorTags || []).forEach(push);
    } else if (cat === '杂物') {
      (r.dumbwaiterTags || []).forEach(push);
    }

    push(r.remark);
    return tokens.join('，');
  }

  function getHiddenStraightFields(rec) {
    const hidden = new Set();
    if (!rec) return hidden;
    if (Array.isArray(rec.inspectionTags) && rec.inspectionTags.includes('定期')) {
      hidden.add('compensation');
      hidden.add('carDoorLock');
    }
    if (rec.machineRoomType === '无机房') {
      hidden.add('handwheel');
    }
    if (rec.tractionType === '钢带') {
      hidden.add('sheaveMaterial');
    }
    return hidden;
  }

  function groupRecordsByProject(records) {
    const groups = [];
    const map = new Map();
    records.forEach((rec) => {
      const key = (rec.projectName || '').trim() || '未命名单位';
      if (!map.has(key)) {
        const g = { projectName: key, items: [] };
        map.set(key, g);
        groups.push(g);
      }
      map.get(key).items.push(rec);
    });
    return groups;
  }

  function formatDayHeader(dateIso) {
    const daySessions = getSessionsByDate(dateIso);
    const titles = [];
    daySessions.forEach((s) => {
      const t = (s.maintenanceUnit || '').trim();
      if (t && !titles.includes(t)) titles.push(t);
    });
    return [formatShortDate(dateIso), ...titles].join(' ').trim();
  }

  function formatDayText(dateIso) {
    const daySessions = getSessionsByDate(dateIso);
    const allRecords = [];
    daySessions.forEach((s) => {
      (s.records || []).forEach((r) => allRecords.push(r));
    });

    const lines = [formatDayHeader(dateIso)];
    const groups = groupRecordsByProject(allRecords);

    groups.forEach((g) => {
      const meta = getMergedDayUnitMeta(daySessions, g.projectName);
      const metaParts = [];
      if (meta.safetyManager) metaParts.push(`安全员:${meta.safetyManager}`);
      if (meta.maintenanceUnit) metaParts.push(`维保:${meta.maintenanceUnit}`);
      const headerLine = metaParts.length > 0 ? `${g.projectName}（${metaParts.join('，')}）` : g.projectName;
      lines.push(headerLine);
      g.items.forEach((rec) => {
        lines.push(formatRecordText(rec));
      });
      lines.push('');
    });

    return lines.join('\n').trim();
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add('hidden');
    }, 2200);
  }

  function openModal(id) {
    $(id).classList.remove('hidden');
  }

  function closeModal(id) {
    $(id).classList.add('hidden');
  }

  function mergePresetValue(listKey, value) {
    const v = String(value || '').trim();
    if (!v) return;
    const list = state.customPresets[listKey];
    if (!list.includes(v)) {
      list.unshift(v);
    }
  }

  // ==================== 主视图渲染 ====================
  function getCardBadgesHtml(rec) {
    if (rec.equipmentType === 'vehicle') {
      const sub = rec.vehicleCategory === '非公路用旅游观光车辆' ? '观光车' : (rec.vehicleCategory || '');
      return `
        <span class="badge badge-amber">厂车</span>
        ${sub ? `<span class="badge badge-gray">${escapeHtml(sub)}</span>` : ''}
        ${rec.vehiclePower ? `<span class="badge badge-teal">${escapeHtml(rec.vehiclePower)}</span>` : ''}
      `;
    }
    if (rec.equipmentType === 'crane') {
      return `
        <span class="badge badge-purple">起重</span>
        ${rec.craneControl ? `<span class="badge badge-gray">${escapeHtml(rec.craneControl)}</span>` : ''}
        ${rec.craneBrake ? `<span class="badge badge-teal">${escapeHtml(rec.craneBrake)}</span>` : ''}
      `;
    }
    const cat = rec.elevatorCategory || '直梯';
    const catBadge = cat === '直梯' ? (rec.machineRoomType || '直梯') : (cat === '杂物' ? '杂物梯' : cat);
    const floorBadge = cat !== '扶梯' ? formatFloorRange(rec.floorStart, rec.floorEnd) : '';
    const showUsage = cat === '直梯' && rec.usageType;
    return `
      <span class="badge badge-blue">${escapeHtml(catBadge)}</span>
      ${showUsage ? `<span class="badge badge-gray">${escapeHtml(rec.usageType)}</span>` : ''}
      ${floorBadge ? `<span class="badge badge-teal">${escapeHtml(floorBadge)}</span>` : ''}
    `;
  }

  function renderMain() {
    const ses = getActiveSession();
    $('demoBanner').classList.toggle('hidden', state.demoBannerDismissed);

    const savedDraft = loadDraft();
    const draftBanner = $('draftResumeBanner');
    if (savedDraft && savedDraft.draft) {
      const eqName = EQUIP_LABELS[savedDraft.draft.equipmentType] || '设备';
      const proj = (savedDraft.draft.projectName || '').trim() || '未填单位';
      const timeStr = savedDraft.savedAt ? `（${savedDraft.savedAt}）` : '';
      $('draftBannerText').textContent = `继续上次未完成记录：${eqName} · ${proj}${timeStr}`;
      draftBanner.classList.remove('hidden');
    } else {
      draftBanner.classList.add('hidden');
    }

    if (!ses) return;

    const daySessions = getSessionsByDate(ses.date);
    const allDayRecords = [];
    daySessions.forEach((s) => (s.records || []).forEach((r) => allDayRecords.push(r)));

    $('sessionDateLabel').textContent = formatShortDate(ses.date);
    const titleStr = (ses.maintenanceUnit || '').trim();
    $('sessionUnitLabel').textContent = titleStr;
    $('sessionUnitLabel').classList.toggle('hidden', !titleStr);
    $('sessionCountText').textContent = `共 ${allDayRecords.length} 台`;

    const container = $('recordsContainer');
    if (allDayRecords.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-title">今天还没有检验记录</div>
          <div>点击下方「+ 电梯」「+ 厂车」「+ 起重」直接开始记录。</div>
        </div>
      `;
      return;
    }

    const groups = groupRecordsByProject(allDayRecords);
    container.innerHTML = groups
      .map((g) => {
        const meta = getMergedDayUnitMeta(daySessions, g.projectName);
        const metaParts = [];
        if (meta.safetyManager) metaParts.push(`安全员:${meta.safetyManager}`);
        if (meta.maintenanceUnit) metaParts.push(`维保:${meta.maintenanceUnit}`);
        const hasMeta = metaParts.length > 0;
        const metaPillText = hasMeta ? metaParts.join(' · ') : '+ 安全员/维保';

        const cardsHtml = g.items
          .map((rec) => {
            const summary = formatRecordText(rec);
            return `
              <article class="record-card" data-record-id="${escapeHtml(rec.id)}">
                <div class="record-card-body" data-action="edit" data-id="${escapeHtml(rec.id)}">
                  <div class="record-top-row">
                    ${rec.unitLabel ? `<span class="record-unit-title">${escapeHtml(rec.unitLabel)}</span>` : ''}
                    ${getCardBadgesHtml(rec)}
                    ${rec.recordedAt ? `<span class="record-time-tag">${escapeHtml(rec.recordedAt)}</span>` : ''}
                  </div>
                  <div class="record-summary">${escapeHtml(summary)}</div>
                </div>
                <div class="record-actions">
                  <button type="button" class="card-btn card-btn-copy" data-action="copy-next" data-id="${escapeHtml(rec.id)}">
                    复制配置
                  </button>
                  <button type="button" class="card-btn card-btn-edit" data-action="edit" data-id="${escapeHtml(rec.id)}">
                    编辑
                  </button>
                  <button type="button" class="card-btn card-btn-del" data-action="delete" data-id="${escapeHtml(rec.id)}">
                    删除
                  </button>
                </div>
              </article>
            `;
          })
          .join('');

        return `
          <div class="project-group">
            <div class="project-group-meta-row">
              <span class="project-group-title">${escapeHtml(g.projectName)} <span class="project-group-count">(${g.items.length}台)</span></span>
              <button type="button" class="unit-meta-pill ${hasMeta ? '' : 'empty'}" data-edit-unit-meta="${escapeHtml(g.projectName)}">
                ${escapeHtml(metaPillText)}
              </button>
            </div>
            ${cardsHtml}
          </div>
        `;
      })
      .join('');
  }

  // ==================== 通用表格与表单渲染 ====================
  function renderChipList(containerId, items, isSelectedFn, dataAttrName, extraClass = '') {
    const el = $(containerId);
    el.innerHTML = items
      .map((item) => {
        const value = typeof item === 'string' ? item : item.value;
        const label = typeof item === 'string' ? item : item.label;
        const active = isSelectedFn(value) ? 'active' : '';
        return `<button type="button" class="chip ${extraClass} ${active}" data-${dataAttrName}="${escapeHtml(value)}">${escapeHtml(label)}</button>`;
      })
      .join('');
  }

  function renderTableRows(containerId, rows, record, subRowBuilder = null) {
    const el = $(containerId);
    el.innerHTML = rows
      .map((row) => {
        const curVal = record[row.field] || '';
        const btnsHtml = row.options
          .map((opt) => {
            const active = curVal === opt.value ? 'active' : '';
            return `<button type="button" class="chip ${active}" data-table-field="${escapeHtml(row.field)}" data-table-val="${escapeHtml(opt.value)}">${escapeHtml(opt.label)}</button>`;
          })
          .join('');
        const subHtml = subRowBuilder ? subRowBuilder(row, record) : '';
        return `
          <div class="table-row">
            <span class="table-row-label">${escapeHtml(row.label)}</span>
            <div class="table-row-btns cols-${row.cols}">${btnsHtml}</div>
          </div>
          ${subHtml}
        `;
      })
      .join('');
  }

  function renderBinaryTableRows(containerId, rows, selectedArr, dataAttr) {
    const el = $(containerId);
    el.innerHTML = rows
      .map((row) => {
        const yesActive = selectedArr.includes(row.yes) ? 'active' : '';
        const noActive = selectedArr.includes(row.no) ? 'active' : '';
        return `
          <div class="table-row">
            <span class="table-row-label">${escapeHtml(row.label)}</span>
            <div class="table-row-btns cols-2">
              <button type="button" class="chip ${yesActive}" data-${dataAttr}="${escapeHtml(row.yes)}">${escapeHtml(row.yesText)}</button>
              <button type="button" class="chip ${noActive}" data-${dataAttr}="${escapeHtml(row.no)}">${escapeHtml(row.noText)}</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderVehicleChecks(record) {
    const el = $('vehicleChecksList');
    const checks = record.vehicleChecks || {};
    const isElectric = record.vehiclePower === '电动';

    el.innerHTML = VEHICLE_CLAUSES.map((c) => {
      const val = checks[c.code] || '';
      const dimmed = isElectric && c.iceOnly ? 'dimmed' : '';
      const expanded = Boolean(editorState.expandedClauses[c.code]);
      return `
        <div class="check-row ${dimmed}">
          <div class="check-row-top">
            <button type="button" class="check-title-btn" data-toggle-clause="${escapeHtml(c.code)}">
              <span class="check-code">${escapeHtml(c.code)}</span>${escapeHtml(c.short)}
              ${dimmed ? '<span class="check-dim-hint">(电动常不适用)</span>' : ''}
            </button>
            <div class="check-btns">
              <button type="button" class="check-btn check-btn-ok ${val === 'ok' ? 'active' : ''}" data-vcheck-code="${escapeHtml(c.code)}" data-vcheck-val="ok">✓</button>
              <button type="button" class="check-btn check-btn-na ${val === 'na' ? 'active' : ''}" data-vcheck-code="${escapeHtml(c.code)}" data-vcheck-val="na">不适用</button>
            </div>
          </div>
          ${expanded ? `<div class="check-full-text">${escapeHtml(c.full)}</div>` : ''}
        </div>
      `;
    }).join('');
  }

  // ==================== 录入/编辑页控制 ====================
  function loadUnitMetaInputsForProject(projectName) {
    const ses = getActiveSession();
    const meta = getUnitMetaForSession(ses, projectName);
    $('inpUnitSafetyMgr').value = meta.safetyManager || '';
    $('inpUnitMaint').value = meta.maintenanceUnit || '';
    updateUnitMetaSummary();
  }

  function updateUnitMetaSummary() {
    const sm = $('inpUnitSafetyMgr').value.trim();
    const mu = $('inpUnitMaint').value.trim();
    const parts = [];
    if (sm) parts.push(`安全员:${sm}`);
    if (mu) parts.push(`维保:${mu}`);
    $('unitMetaToggleSummary').textContent = parts.length > 0
      ? `同单位共用：${parts.join(' · ')}`
      : '安全管理员 / 维保单位（同使用单位共用，选填）';
    $('unitMetaFields').classList.toggle('hidden', !editorState.unitMetaExpanded);
    $('unitMetaArrow').textContent = editorState.unitMetaExpanded ? '▴' : '▾';
  }

  function openEditor(mode, payload = 'elevator') {
    const ses = getActiveSession();
    editorState.expandedClauses = {};
    editorState.unitMetaExpanded = false;

    if (mode === 'resume' && payload && typeof payload === 'object') {
      const saved = payload;
      editorState.mode = saved.mode === 'edit' ? 'edit' : (saved.mode === 'copy' ? 'copy' : 'new');
      editorState.editingId = saved.editingId || null;
      editorState.dirty = true;
      editorState.draft = createEmptyRecord(saved.draft);
      $('editorTitle').textContent = editorState.mode === 'edit'
        ? `编辑${EQUIP_LABELS[editorState.draft.equipmentType] || '记录'}`
        : (editorState.mode === 'copy' ? '复制配置新增' : `新增${EQUIP_LABELS[editorState.draft.equipmentType] || '记录'}`);
    } else if (mode === 'edit' && payload && typeof payload === 'object') {
      editorState.mode = 'edit';
      editorState.editingId = payload.id;
      editorState.dirty = false;
      editorState.draft = createEmptyRecord(JSON.parse(JSON.stringify(payload)));
      $('editorTitle').textContent = `编辑${EQUIP_LABELS[editorState.draft.equipmentType] || '记录'}`;
    } else if (mode === 'copy' && payload && typeof payload === 'object') {
      editorState.mode = 'copy';
      editorState.editingId = null;
      editorState.dirty = false;
      editorState.draft = buildCopiedRecord(payload);
      $('editorTitle').textContent = '复制配置新增';
    } else if (mode === 'same-unit' && payload && typeof payload === 'object') {
      editorState.mode = 'new';
      editorState.editingId = null;
      editorState.dirty = false;
      editorState.draft = createEmptyRecord({
        equipmentType: payload.equipType || 'elevator',
        projectName: payload.projectName || '',
        recordedAt: nowTimeHm()
      });
      $('editorTitle').textContent = `新增${EQUIP_LABELS[editorState.draft.equipmentType] || '记录'}`;
    } else {
      editorState.mode = 'new';
      editorState.editingId = null;
      editorState.dirty = false;
      const equipType = typeof payload === 'string' ? payload : 'elevator';
      const lastRec = ses && ses.records.length > 0 ? ses.records[ses.records.length - 1] : null;
      editorState.draft = createEmptyRecord({
        equipmentType: equipType,
        projectName: lastRec ? lastRec.projectName : '',
        recordedAt: nowTimeHm()
      });
      $('editorTitle').textContent = `新增${EQUIP_LABELS[equipType] || '记录'}`;
    }

    $('copyConfirmBanner').classList.toggle('hidden', editorState.mode !== 'copy');
    $('editorView').classList.remove('hidden');
    $('editorView').setAttribute('aria-hidden', 'false');
    $('editorForm').scrollTop = 0;

    syncEditorInputsFromDraft();
    loadUnitMetaInputsForProject(editorState.draft.projectName);
    if (mode === 'resume' && payload && payload.unitMetaDraft) {
      if (payload.unitMetaDraft.safetyManager) $('inpUnitSafetyMgr').value = payload.unitMetaDraft.safetyManager;
      if (payload.unitMetaDraft.maintenanceUnit) $('inpUnitMaint').value = payload.unitMetaDraft.maintenanceUnit;
      updateUnitMetaSummary();
    }
    renderEditorDynamicParts();

    if (mode === 'copy' || mode === 'same-unit') {
      setTimeout(() => $('inpUnitLabel').focus(), 80);
    }
  }

  function closeEditor() {
    $('editorView').classList.add('hidden');
    $('editorView').setAttribute('aria-hidden', 'true');
  }

  function syncEditorInputsFromDraft() {
    const d = editorState.draft;
    $('inpProjectName').value = d.projectName || '';
    $('inpUnitLabel').value = d.unitLabel || '';
    $('inpInspectionNote').value = d.inspectionNote || '';

    const rawStart = String(d.floorStart || '').trim();
    if (rawStart.startsWith('-')) {
      editorState.floorStartNeg = true;
      $('inpFloorStart').value = rawStart.slice(1);
    } else {
      editorState.floorStartNeg = false;
      $('inpFloorStart').value = rawStart;
    }
    $('btnFloorStartNeg').classList.toggle('active', editorState.floorStartNeg);
    $('btnFloorStartNeg').setAttribute('aria-pressed', editorState.floorStartNeg ? 'true' : 'false');

    $('inpFloorEnd').value = d.floorEnd || '';
    $('inpBrand').value = d.brand || '';
    $('inpVehicleModel').value = d.vehicleModel || '';
    $('inpVehicleMfgDate').value = d.vehicleMfgDate || '';
    $('inpRemark').value = d.remark || '';
  }

  function computeFloorStartFromUi() {
    let val = $('inpFloorStart').value.trim();
    if (val.startsWith('-')) {
      val = val.slice(1);
      $('inpFloorStart').value = val;
      editorState.floorStartNeg = true;
      $('btnFloorStartNeg').classList.add('active');
      $('btnFloorStartNeg').setAttribute('aria-pressed', 'true');
    }
    if (!val) return '';
    return (editorState.floorStartNeg ? '-' : '') + val;
  }

  function getSessionRecentProjects() {
    const ses = getActiveSession();
    const seen = new Set();
    const list = [];
    if (ses) {
      for (let i = ses.records.length - 1; i >= 0; i--) {
        const p = (ses.records[i].projectName || '').trim();
        if (p && !seen.has(p)) {
          seen.add(p);
          list.push(p);
        }
      }
    }
    return list.slice(0, 6);
  }

  function updateEditorPreview() {
    const d = editorState.draft;
    const prefix = d.projectName ? `${d.projectName}：` : '';
    $('editorPreviewText').textContent = `${prefix}${formatRecordText(d)}`;
    $('floorPreviewBadge').textContent = formatFloorRange(d.floorStart, d.floorEnd) || '未填层站';
  }

  function renderFloorStartQuick() {
    const d = editorState.draft;
    renderChipList(
      'grpFloorStartQuick',
      FLOOR_START_QUICK.map((v) => ({ value: v, label: formatFloorLabel(v) })),
      (v) => String(d.floorStart) === v,
      'floor-start-quick'
    );
  }

  function renderEditorDynamicParts() {
    const d = editorState.draft;
    const eq = d.equipmentType || 'elevator';

    // 设备大类切换按钮高亮与动态提示
    $('grpEquipType').querySelectorAll('.equip-tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.equipType === eq);
    });
    $('inpUnitLabel').placeholder = UNIT_LABEL_PLACEHOLDERS[eq] || '选填';

    // 最近使用单位
    renderChipList(
      'recentProjectsChips',
      getSessionRecentProjects(),
      (v) => d.projectName === v,
      'recent-project',
      'chip-compact'
    );

    // 电梯 / 厂车 / 起重 三块切换
    const isElevator = eq === 'elevator';
    const isVehicle = eq === 'vehicle';
    const isCrane = eq === 'crane';

    $('secUnitMetaInline').classList.toggle('hidden', !isElevator);
    $('unitQuickChips').classList.toggle('hidden', !isElevator);
    $('secElevatorAll').classList.toggle('hidden', !isElevator);
    $('secVehicleAll').classList.toggle('hidden', !isVehicle);
    $('secCraneAll').classList.toggle('hidden', !isCrane);

    if (isElevator) {
      const cat = d.elevatorCategory || '直梯';
      const isStraight = cat === '直梯';
      const isEsc = cat === '扶梯';
      const isDW = cat === '杂物';

      renderChipList('grpCategory', CATEGORIES, (v) => cat === v, 'category');
      renderChipList('grpInspectionTags', INSPECTION_TAGS, (v) => d.inspectionTags.includes(v), 'insp-tag');

      $('secFloors').classList.toggle('hidden', isEsc);
      $('secStraightTable').classList.toggle('hidden', !isStraight);
      $('secEscalator').classList.toggle('hidden', !isEsc);
      $('secDumbwaiter').classList.toggle('hidden', !isDW);

      renderFloorStartQuick();

      if (isStraight) {
        const hiddenFields = getHiddenStraightFields(d);
        const visibleStraightRows = STRAIGHT_TABLE_ROWS.filter((row) => !hiddenFields.has(row.field));
        renderTableRows('straightTableList', visibleStraightRows, d, (row, rec) => {
          if (row.field === 'machineRoomType' && rec.machineRoomType === '有机房') {
            const curMode = rec.machineRoomMode || '';
            return `
              <div class="table-sub-row">
                <span class="table-row-label">机房形式（选填）</span>
                <div class="table-row-btns cols-2">
                  <button type="button" class="chip ${curMode === '独立机房' ? 'active' : ''}" data-table-field="machineRoomMode" data-table-val="独立机房">独立</button>
                  <button type="button" class="chip ${curMode === '共用机房' ? 'active' : ''}" data-table-field="machineRoomMode" data-table-val="共用机房">共用</button>
                </div>
              </div>
            `;
          }
          return '';
        });
        renderChipList('grpFeatures', FEATURE_OPTIONS, (v) => d.features.includes(v), 'feature', 'chip-compact');
      } else if (isEsc) {
        renderBinaryTableRows('escalatorTableList', ESCALATOR_TABLE_ROWS, d.escalatorTags, 'esc-tag');
      } else if (isDW) {
        renderBinaryTableRows('grpDumbwaiterEntry', DUMBWAITER_ENTRY_ROWS, d.dumbwaiterTags, 'dw-tag');
        renderBinaryTableRows('grpDumbwaiterSafety', DUMBWAITER_SAFETY_ROWS, d.dumbwaiterTags, 'dw-tag');
      }

      renderChipList('grpBrand', BRAND_OPTIONS, (v) => d.brand === v, 'brand', 'chip-compact');
    } else if (isVehicle) {
      renderTableRows('vehicleBasicTable', VEHICLE_BASIC_ROWS, d);
      renderVehicleChecks(d);
    } else if (isCrane) {
      renderTableRows('craneTableList', CRANE_TABLE_ROWS, d, (row, rec) => {
        if (row.field === 'craneCantilever' && rec.craneCantilever === '有悬臂') {
          return `
            <div class="cantilever-row">
              <span class="inline-label">悬臂长度</span>
              <input type="number" id="inpCraneLeft" class="num-input" inputmode="decimal" step="any" placeholder="左 m" value="${escapeHtml(rec.craneCantileverLeft || '')}" />
              <span class="floor-sep">/</span>
              <input type="number" id="inpCraneRight" class="num-input" inputmode="decimal" step="any" placeholder="右 m" value="${escapeHtml(rec.craneCantileverRight || '')}" />
            </div>
          `;
        }
        return '';
      });
    }

    updateUnitMetaSummary();
    updateEditorPreview();
  }

  function toggleSingle(field, value) {
    const d = editorState.draft;
    d[field] = d[field] === value ? '' : value;
  }

  function toggleMultiWithExclusives(arr, value) {
    const idx = arr.indexOf(value);
    if (idx >= 0) {
      arr.splice(idx, 1);
      return;
    }
    const opposite = MUTUAL_EXCLUSIVES[value];
    if (opposite) {
      const oppIdx = arr.indexOf(opposite);
      if (oppIdx >= 0) arr.splice(oppIdx, 1);
    }
    arr.push(value);
  }

  function commitEditorDraft(nextMode = 'close') {
    const d = editorState.draft;
    d.projectName = $('inpProjectName').value.trim() || '未命名单位';
    d.unitLabel = $('inpUnitLabel').value.trim();
    d.inspectionNote = $('inpInspectionNote').value.trim();
    d.floorStart = computeFloorStartFromUi();
    d.floorEnd = $('inpFloorEnd').value.trim();
    d.brand = $('inpBrand').value.trim();
    d.vehicleModel = $('inpVehicleModel').value.trim();
    d.vehicleMfgDate = $('inpVehicleMfgDate').value.trim();
    d.remark = $('inpRemark').value.trim();

    if (d.equipmentType === 'elevator') {
      if (d.elevatorCategory !== '直梯') {
        d.machineRoomType = '';
        d.machineRoomMode = '';
        d.usageType = '';
      } else {
        if (d.machineRoomType !== '有机房') {
          d.machineRoomMode = '';
        }
        getHiddenStraightFields(d).forEach((f) => {
          d[f] = '';
        });
      }
    }

    if (!d.recordedAt) d.recordedAt = nowTimeHm();

    const ses = getActiveSession();

    // 保存电梯时同步更新该使用单位共用的安全员和维保单位
    if (d.equipmentType === 'elevator' && d.projectName) {
      const sm = $('inpUnitSafetyMgr').value.trim();
      const mu = $('inpUnitMaint').value.trim();
      if (!ses.unitMeta) ses.unitMeta = {};
      if (sm || mu) {
        ses.unitMeta[d.projectName] = { safetyManager: sm, maintenanceUnit: mu };
        if (mu) mergePresetValue('maintenanceUnits', mu);
      } else if (ses.unitMeta[d.projectName]) {
        delete ses.unitMeta[d.projectName];
      }
    }

    if (editorState.mode === 'edit' && editorState.editingId) {
      const idx = ses.records.findIndex((r) => r.id === editorState.editingId);
      if (idx >= 0) ses.records[idx] = d;
    } else {
      ses.records.push(d);
    }

    clearDraft();
    editorState.dirty = false;
    saveState();
    renderMain();

    if (nextMode === 'same-unit') {
      showToast('已保存，同单位继续新增');
      openEditor('same-unit', { equipType: d.equipmentType, projectName: d.projectName });
    } else if (nextMode === 'copy-config') {
      showToast('已保存，已复制配置');
      openEditor('copy', d);
    } else {
      showToast('已保存记录');
      closeEditor();
    }
  }

  // ==================== 使用单位共用信息弹窗 ====================
  function openUnitMetaModal(projectName) {
    unitMetaTargetProject = projectName;
    const ses = getActiveSession();
    const daySessions = getSessionsByDate(ses.date);
    const meta = getMergedDayUnitMeta(daySessions, projectName);
    $('unitMetaModalTitle').textContent = `${projectName} · 共用信息`;
    $('inpModalSafetyMgr').value = meta.safetyManager || '';
    $('inpModalMaintUnit').value = meta.maintenanceUnit || '';
    renderModalMaintChips();
    openModal('unitMetaModal');
  }

  function renderModalMaintChips() {
    const val = $('inpModalMaintUnit').value.trim();
    renderChipList(
      'modalMaintUnitChips',
      state.customPresets.maintenanceUnits,
      (v) => v === val,
      'modal-maint',
      'chip-compact'
    );
  }

  function saveUnitMetaModal() {
    const ses = getActiveSession();
    const sm = $('inpModalSafetyMgr').value.trim();
    const mu = $('inpModalMaintUnit').value.trim();
    if (mu) mergePresetValue('maintenanceUnits', mu);

    const daySessions = getSessionsByDate(ses.date);
    daySessions.forEach((s) => {
      if (!s.unitMeta) s.unitMeta = {};
      if (sm || mu) {
        s.unitMeta[unitMetaTargetProject] = { safetyManager: sm, maintenanceUnit: mu };
      } else {
        delete s.unitMeta[unitMetaTargetProject];
      }
    });

    saveState();
    renderMain();
    closeModal('unitMetaModal');
    showToast('已更新单位共用信息');
  }

  // ==================== 日程管理 & 历史日程 ====================
  function openSessionModal() {
    const ses = getActiveSession();
    if (!ses) return;
    $('inpSessionDate').value = ses.date;
    $('inpSessionUnit').value = ses.maintenanceUnit || '';
    renderSessionQuickChips();
    openModal('sessionModal');
  }

  function renderSessionQuickChips() {
    const unitVal = $('inpSessionUnit').value.trim();
    renderChipList(
      'sessionUnitChips',
      state.customPresets.maintenanceUnits,
      (v) => v === unitVal,
      'ses-unit',
      'chip-compact'
    );
  }

  function saveSessionFromModal() {
    const ses = getActiveSession();
    if (!ses) return;
    const date = $('inpSessionDate').value || todayIso();
    const maintenanceUnit = $('inpSessionUnit').value.trim();
    if (maintenanceUnit) mergePresetValue('maintenanceUnits', maintenanceUnit);
    ses.date = date;
    ses.maintenanceUnit = maintenanceUnit;
    saveState();
    renderMain();
    closeModal('sessionModal');
    showToast('已更新日期/标题');
  }

  function renderHistoryList() {
    const q = $('inpHistorySearch').value.trim().toLowerCase();
    const sorted = [...state.sessions].sort((a, b) => b.date.localeCompare(a.date));

    const filtered = sorted.filter((s) => {
      if (!q) return true;
      const metaText = s.unitMeta
        ? Object.values(s.unitMeta).map((m) => `${m.safetyManager} ${m.maintenanceUnit}`).join(' ')
        : '';
      const text = [
        s.date,
        formatShortDate(s.date),
        s.maintenanceUnit,
        metaText,
        ...s.records.map((r) => `${r.projectName} ${r.unitLabel} ${formatRecordText(r)}`)
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });

    if (filtered.length === 0) {
      $('historyList').innerHTML = `<div class="empty-state">没有找到匹配的日程</div>`;
      return;
    }

    $('historyList').innerHTML = filtered
      .map((s) => {
        const isCurrent = s.id === state.activeSessionId;
        const projects = [...new Set(s.records.map((r) => r.projectName).filter(Boolean))];
        const subText = projects.length > 0 ? projects.join('、') : '暂无检验记录';
        return `
          <div class="history-item ${isCurrent ? 'active' : ''}">
            <div class="history-item-main" data-switch-session="${escapeHtml(s.id)}">
              <div class="history-item-title">
                ${escapeHtml(formatShortDate(s.date))}${s.maintenanceUnit ? ` ${escapeHtml(s.maintenanceUnit)}` : ''}
                （${s.records.length}台）
              </div>
              <div class="history-item-sub">${escapeHtml(subText)}</div>
            </div>
            <button type="button" class="card-btn card-btn-del" data-delete-session="${escapeHtml(s.id)}">删除</button>
          </div>
        `;
      })
      .join('');
  }

  // ==================== 设置 & 自定义常用项 ====================
  function renderSettingsPresets() {
    $('presetUnitsManager').innerHTML = state.customPresets.maintenanceUnits
      .map(
        (item) => `
        <span class="chip chip-compact chip-removable">
          <span>${escapeHtml(item)}</span>
          <button type="button" class="chip-del-x" data-del-preset="maintenanceUnits" data-val="${escapeHtml(item)}" aria-label="删除">✕</button>
        </span>
      `
      )
      .join('');
  }

  // ==================== 存入苹果备忘录 / 分享 / 复制 / CSV ====================
  function isLocalLanHost() {
    const h = location.hostname || '';
    return (
      h === 'localhost' ||
      h === '127.0.0.1' ||
      /^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[01])\./.test(h)
    );
  }

  async function probeNotesBridge() {
    if (!location.protocol.startsWith('http') || !isLocalLanHost()) return;
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 1500) : null;
    try {
      const resp = await fetch('./api/health', {
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.ok && data.notesBridge) {
        hasLocalNotesBridge = true;
        const pill = $('syncStatusPill');
        pill.textContent = '已连苹果备忘录';
        pill.classList.add('connected');
        pill.title = '已连接 Mac 备忘录接口，点「存入备忘录」可直接写入';
      }
    } catch (e) {
      // 静态托管或离线打开时保持本地离线模式
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function saveSessionToNotes() {
    const ses = getActiveSession();
    if (!ses) return;
    const daySessions = getSessionsByDate(ses.date);
    const totalCount = daySessions.reduce((acc, s) => acc + s.records.length, 0);
    if (totalCount === 0) {
      showToast('今天还没有可存入的记录');
      return;
    }

    const title = formatDayHeader(ses.date);
    const text = formatDayText(ses.date);

    if (hasLocalNotesBridge) {
      const btn = $('btnSaveToNotes');
      btn.disabled = true;
      const origText = btn.textContent;
      btn.textContent = '写入中...';
      try {
        const resp = await fetch('./api/save-to-notes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title, content: text, date: ses.date })
        });
        const data = await resp.json();
        if (!resp.ok || !data.ok) throw new Error((data && data.error) || '写入失败');
        showToast(data.action === 'updated' ? '已更新当天苹果备忘录' : '已新建当天苹果备忘录');
        return;
      } catch (err) {
        showToast('写入备忘录失败，已改为复制文本');
        await copyTextWithFallback(text, '已复制文本，可手动粘贴到备忘录');
        return;
      } finally {
        btn.disabled = false;
        btn.textContent = origText;
      }
    }

    if (navigator.share) {
      try {
        await navigator.share({ title, text });
        showToast('已打开分享，请选择「备忘录」');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    await copyTextWithFallback(text, '已复制，可直接粘贴到备忘录');
  }

  async function copyTextWithFallback(text, successMsg = '已复制当天检验文本') {
    if (!text) {
      showToast('当前没有可复制的内容');
      return;
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return;
      }
    } catch (e) {}

    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) {
        showToast(successMsg);
        return;
      }
    } catch (e) {}

    $('txtCopyFallback').value = text;
    openModal('copyFallbackModal');
  }

  function csvCell(val) {
    const s = String(val == null ? '' : val).replace(/"/g, '""');
    return `"${s}"`;
  }

  function buildCsvContent(sessions) {
    const headers = [
      '日期', '标题/记忆点', '使用单位', '安全管理人员', '维保单位',
      '设备大类', '设备编号/梯号', '梯种/类别', '规格/楼层/型号',
      '检验性质/类别', '核心参数汇总', '备注/其他记录', '记录时间', '完整汇总文本'
    ];
    const rows = [headers.map(csvCell).join(',')];

    sessions.forEach((s) => {
      s.records.forEach((r) => {
        const meta = getUnitMetaForSession(s, r.projectName);
        const eqLabel = EQUIP_LABELS[r.equipmentType] || '电梯';
        let subCat = '';
        let spec = '';
        let insp = '';

        if (r.equipmentType === 'vehicle') {
          subCat = r.vehicleCategory || '';
          spec = [r.vehicleModel, r.vehicleMfgDate ? `制造:${r.vehicleMfgDate}` : ''].filter(Boolean).join(' ');
          insp = r.vehicleInspectionType || '';
        } else if (r.equipmentType === 'crane') {
          subCat = '起重机械';
          spec = r.craneCantilever === '有悬臂'
            ? `悬臂${r.craneCantileverLeft || '?'}m/${r.craneCantileverRight || '?'}m`
            : (r.craneCantilever || '');
          insp = '';
        } else {
          const cat = r.elevatorCategory || '直梯';
          subCat = cat === '直梯' ? `${r.machineRoomType || '直梯'}${r.usageType || ''}` : cat;
          spec = cat !== '扶梯' ? formatFloorRange(r.floorStart, r.floorEnd) : '';
          insp = [...(r.inspectionTags || []), r.inspectionNote].filter(Boolean).join('、');
        }

        const fullText = formatRecordText(r);
        const row = [
          s.date,
          s.maintenanceUnit || '',
          r.projectName,
          meta.safetyManager,
          meta.maintenanceUnit,
          eqLabel,
          r.unitLabel,
          subCat,
          spec,
          insp,
          fullText,
          r.remark || '',
          r.recordedAt || '',
          fullText
        ];
        rows.push(row.map(csvCell).join(','));
      });
    });

    return '\uFEFF' + rows.join('\r\n');
  }

  function triggerDownload(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // ==================== 事件绑定 ====================
  function bindEvents() {
    $('btnDismissDemo').addEventListener('click', () => {
      state.demoBannerDismissed = true;
      saveState();
      renderMain();
    });

    $('btnEditDayTitle').addEventListener('click', openSessionModal);
    $('btnResumeDraft').addEventListener('click', () => {
      const saved = loadDraft();
      if (!saved) {
        renderMain();
        return;
      }
      if (saved.sessionId) {
        const targetSes = state.sessions.find((s) => s.id === saved.sessionId);
        if (targetSes) state.activeSessionId = targetSes.id;
      }
      openEditor('resume', saved);
    });
    $('btnDiscardDraft').addEventListener('click', () => {
      clearDraft();
      renderMain();
      showToast('已丢弃未完成草稿');
    });
    $('btnAddElevator').addEventListener('click', () => openEditor('new', 'elevator'));
    $('btnAddVehicle').addEventListener('click', () => openEditor('new', 'vehicle'));
    $('btnAddCrane').addEventListener('click', () => openEditor('new', 'crane'));
    $('btnSaveToNotes').addEventListener('click', saveSessionToNotes);

    $('btnCopyDayText').addEventListener('click', () => {
      const ses = getActiveSession();
      if (!ses) return;
      const daySessions = getSessionsByDate(ses.date);
      const totalCount = daySessions.reduce((acc, s) => acc + s.records.length, 0);
      if (totalCount === 0) {
        showToast('今天还没有可复制的记录');
        return;
      }
      copyTextWithFallback(formatDayText(ses.date));
    });

    $('btnExportDayCsv').addEventListener('click', () => {
      const ses = getActiveSession();
      if (!ses) return;
      const daySessions = getSessionsByDate(ses.date);
      const totalCount = daySessions.reduce((acc, s) => acc + s.records.length, 0);
      if (totalCount === 0) {
        showToast('今天还没有可导出的记录');
        return;
      }
      triggerDownload(buildCsvContent(daySessions), `${ses.date}_特检记录.csv`, 'text/csv;charset=utf-8;');
      showToast('已导出 Excel (CSV)');
    });

    // 主列表卡片与单位共用信息事件委托
    $('recordsContainer').addEventListener('click', (e) => {
      const unitMetaBtn = e.target.closest('[data-edit-unit-meta]');
      if (unitMetaBtn) {
        openUnitMetaModal(unitMetaBtn.dataset.editUnitMeta);
        return;
      }

      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.dataset.action;
      const id = target.dataset.id;
      const ses = getActiveSession();
      const daySessions = getSessionsByDate(ses.date);

      let ownerSes = null;
      let rec = null;
      for (const s of daySessions) {
        const found = s.records.find((r) => r.id === id);
        if (found) {
          ownerSes = s;
          rec = found;
          break;
        }
      }
      if (!rec || !ownerSes) return;

      if (action === 'edit') {
        state.activeSessionId = ownerSes.id;
        openEditor('edit', rec);
      } else if (action === 'copy-next') {
        state.activeSessionId = ownerSes.id;
        openEditor('copy', rec);
      } else if (action === 'delete') {
        if (confirm(`确认删除「${rec.projectName}${rec.unitLabel ? ' ' + rec.unitLabel : ''}」这条记录吗？`)) {
          ownerSes.records = ownerSes.records.filter((r) => r.id !== id);
          saveState();
          renderMain();
          showToast('已删除');
        }
      }
    });

    // 编辑器顶栏与底栏按钮
    $('btnEditorCancel').addEventListener('click', () => {
      if (editorState.dirty && !confirm('放弃当前未保存的记录吗？')) return;
      clearDraft();
      editorState.dirty = false;
      closeEditor();
      renderMain();
    });
    $('btnEditorSaveTop').addEventListener('click', () => commitEditorDraft('close'));
    $('btnSaveRecord').addEventListener('click', () => commitEditorDraft('close'));
    $('btnSaveAndSameUnit').addEventListener('click', () => commitEditorDraft('same-unit'));
    $('btnSaveAndCopyConfig').addEventListener('click', () => commitEditorDraft('copy-config'));

    // 设备大类切换（清空上一设备专属字段与编号，避免串号）
    $('grpEquipType').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-equip-type]');
      if (!btn) return;
      const nextEq = btn.dataset.equipType;
      const old = editorState.draft;
      if (!old || nextEq === old.equipmentType) return;

      if (editorState.mode === 'edit' && !confirm('切换设备大类将清空原设备的专属参数，确定切换吗？')) {
        return;
      }

      editorState.draft = createEmptyRecord({
        id: old.id,
        equipmentType: nextEq,
        projectName: old.projectName || '',
        remark: old.remark || '',
        recordedAt: old.recordedAt || nowTimeHm(),
        createdAt: old.createdAt || Date.now()
      });
      if (editorState.mode === 'edit') {
        $('editorTitle').textContent = `编辑${EQUIP_LABELS[nextEq] || '记录'}`;
      } else {
        $('editorTitle').textContent = `新增${EQUIP_LABELS[nextEq] || '记录'}`;
      }
      syncEditorInputsFromDraft();
      loadUnitMetaInputsForProject(editorState.draft.projectName);
      renderEditorDynamicParts();
      markDirtyAndPersist();
    });

    $('btnClearProject').addEventListener('click', () => {
      editorState.draft.projectName = '';
      $('inpProjectName').value = '';
      loadUnitMetaInputsForProject('');
      $('inpProjectName').focus();
      renderEditorDynamicParts();
      markDirtyAndPersist();
    });

    $('unitQuickChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-unit]');
      if (!btn) return;
      editorState.draft.unitLabel = btn.dataset.quickUnit;
      $('inpUnitLabel').value = editorState.draft.unitLabel;
      updateEditorPreview();
      markDirtyAndPersist();
    });

    $('btnToggleUnitMeta').addEventListener('click', () => {
      editorState.unitMetaExpanded = !editorState.unitMetaExpanded;
      updateUnitMetaSummary();
    });
    $('inpUnitSafetyMgr').addEventListener('input', () => {
      updateUnitMetaSummary();
      markDirtyAndPersist();
    });
    $('inpUnitMaint').addEventListener('input', () => {
      updateUnitMetaSummary();
      markDirtyAndPersist();
    });

    // 编辑器表单事件委托（所有表格/按钮/条款）
    $('editorForm').addEventListener('click', (e) => {
      const clauseTitleBtn = e.target.closest('[data-toggle-clause]');
      if (clauseTitleBtn) {
        const code = clauseTitleBtn.dataset.toggleClause;
        editorState.expandedClauses[code] = !editorState.expandedClauses[code];
        renderVehicleChecks(editorState.draft);
        return;
      }

      const vcheckBtn = e.target.closest('[data-vcheck-code]');
      if (vcheckBtn) {
        const code = vcheckBtn.dataset.vcheckCode;
        const val = vcheckBtn.dataset.vcheckVal;
        if (!editorState.draft.vehicleChecks) editorState.draft.vehicleChecks = {};
        editorState.draft.vehicleChecks[code] = editorState.draft.vehicleChecks[code] === val ? '' : val;
        renderVehicleChecks(editorState.draft);
        updateEditorPreview();
        markDirtyAndPersist();
        return;
      }

      const btn = e.target.closest('button.chip');
      if (!btn) return;
      const d = editorState.draft;

      if (btn.dataset.recentProject !== undefined) {
        d.projectName = btn.dataset.recentProject;
        $('inpProjectName').value = d.projectName;
        loadUnitMetaInputsForProject(d.projectName);
        renderEditorDynamicParts();
        markDirtyAndPersist();
      } else if (btn.dataset.category !== undefined) {
        d.elevatorCategory = btn.dataset.category;
        renderEditorDynamicParts();
        markDirtyAndPersist();
      } else if (btn.dataset.inspTag !== undefined) {
        toggleMultiWithExclusives(d.inspectionTags, btn.dataset.inspTag);
        renderEditorDynamicParts();
        markDirtyAndPersist();
      } else if (btn.dataset.floorStartQuick !== undefined) {
        const val = btn.dataset.floorStartQuick;
        d.floorStart = val;
        if (val.startsWith('-')) {
          editorState.floorStartNeg = true;
          $('inpFloorStart').value = val.slice(1);
        } else {
          editorState.floorStartNeg = false;
          $('inpFloorStart').value = val;
        }
        $('btnFloorStartNeg').classList.toggle('active', editorState.floorStartNeg);
        $('btnFloorStartNeg').setAttribute('aria-pressed', editorState.floorStartNeg ? 'true' : 'false');
        renderFloorStartQuick();
        updateEditorPreview();
        markDirtyAndPersist();
        const endInp = $('inpFloorEnd');
        endInp.focus();
        if (endInp.value) endInp.select();
      } else if (btn.dataset.tableField !== undefined) {
        const field = btn.dataset.tableField;
        const val = btn.dataset.tableVal;
        toggleSingle(field, val);
        renderEditorDynamicParts();
        markDirtyAndPersist();
      } else if (btn.dataset.feature !== undefined) {
        toggleMultiWithExclusives(d.features, btn.dataset.feature);
        renderEditorDynamicParts();
        markDirtyAndPersist();
      } else if (btn.dataset.escTag !== undefined) {
        toggleMultiWithExclusives(d.escalatorTags, btn.dataset.escTag);
        renderEditorDynamicParts();
        markDirtyAndPersist();
      } else if (btn.dataset.dwTag !== undefined) {
        toggleMultiWithExclusives(d.dumbwaiterTags, btn.dataset.dwTag);
        renderEditorDynamicParts();
        markDirtyAndPersist();
      } else if (btn.dataset.brand !== undefined) {
        toggleSingle('brand', btn.dataset.brand);
        $('inpBrand').value = d.brand;
        renderEditorDynamicParts();
        markDirtyAndPersist();
      }
    });

    // 起重悬臂动态输入框监听
    $('editorForm').addEventListener('input', (e) => {
      if (e.target.id === 'inpCraneLeft') {
        editorState.draft.craneCantileverLeft = e.target.value;
        updateEditorPreview();
        markDirtyAndPersist();
      } else if (e.target.id === 'inpCraneRight') {
        editorState.draft.craneCantileverRight = e.target.value;
        updateEditorPreview();
        markDirtyAndPersist();
      }
    });

    // 起始层「负」号切换
    $('btnFloorStartNeg').addEventListener('click', () => {
      editorState.floorStartNeg = !editorState.floorStartNeg;
      $('btnFloorStartNeg').classList.toggle('active', editorState.floorStartNeg);
      $('btnFloorStartNeg').setAttribute('aria-pressed', editorState.floorStartNeg ? 'true' : 'false');
      editorState.draft.floorStart = computeFloorStartFromUi();
      renderFloorStartQuick();
      updateEditorPreview();
      markDirtyAndPersist();
    });

    // 输入框实时同步预览并保存草稿
    const syncField = (inputId, field) => {
      $(inputId).addEventListener('input', (e) => {
        editorState.draft[field] = e.target.value;
        updateEditorPreview();
        markDirtyAndPersist();
      });
    };
    $('inpProjectName').addEventListener('input', (e) => {
      editorState.draft.projectName = e.target.value;
      loadUnitMetaInputsForProject(e.target.value);
      updateEditorPreview();
      markDirtyAndPersist();
    });
    syncField('inpUnitLabel', 'unitLabel');
    syncField('inpInspectionNote', 'inspectionNote');
    $('inpFloorStart').addEventListener('input', () => {
      editorState.draft.floorStart = computeFloorStartFromUi();
      renderFloorStartQuick();
      updateEditorPreview();
      markDirtyAndPersist();
    });
    syncField('inpFloorEnd', 'floorEnd');
    syncField('inpBrand', 'brand');
    syncField('inpVehicleModel', 'vehicleModel');
    syncField('inpVehicleMfgDate', 'vehicleMfgDate');
    syncField('inpRemark', 'remark');

    // 使用单位共用信息弹窗
    $('modalMaintUnitChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-modal-maint]');
      if (!btn) return;
      $('inpModalMaintUnit').value = btn.dataset.modalMaint;
      renderModalMaintChips();
    });
    $('inpModalMaintUnit').addEventListener('input', renderModalMaintChips);
    $('btnSaveUnitMeta').addEventListener('click', saveUnitMetaModal);

    // 日期/标题弹窗
    $('sessionUnitChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ses-unit]');
      if (!btn) return;
      $('inpSessionUnit').value = btn.dataset.sesUnit;
      renderSessionQuickChips();
    });
    $('inpSessionUnit').addEventListener('input', renderSessionQuickChips);
    $('btnSaveSession').addEventListener('click', saveSessionFromModal);

    // 历史日程弹窗
    $('btnOpenHistory').addEventListener('click', () => {
      $('inpHistorySearch').value = '';
      renderHistoryList();
      openModal('historyModal');
    });
    $('inpHistorySearch').addEventListener('input', renderHistoryList);
    $('btnNewTodayFromHistory').addEventListener('click', () => {
      const today = todayIso();
      let existing = state.sessions.find((s) => s.date === today);
      if (!existing) {
        existing = {
          id: uid('ses'),
          date: today,
          maintenanceUnit: '',
          unitMeta: {},
          createdAt: Date.now(),
          records: []
        };
        state.sessions.unshift(existing);
      }
      state.activeSessionId = existing.id;
      saveState();
      renderMain();
      closeModal('historyModal');
      showToast('已切换到今日日程');
    });
    $('historyList').addEventListener('click', (e) => {
      const switchEl = e.target.closest('[data-switch-session]');
      if (switchEl) {
        state.activeSessionId = switchEl.dataset.switchSession;
        saveState();
        renderMain();
        closeModal('historyModal');
        return;
      }
      const delEl = e.target.closest('[data-delete-session]');
      if (delEl) {
        const sid = delEl.dataset.deleteSession;
        if (state.sessions.length <= 1) {
          showToast('至少保留一个日程');
          return;
        }
        if (confirm('确定删除该日程及其全部记录吗？')) {
          state.sessions = state.sessions.filter((s) => s.id !== sid);
          if (state.activeSessionId === sid) state.activeSessionId = state.sessions[0].id;
          saveState();
          renderHistoryList();
          renderMain();
          showToast('已删除日程');
        }
      }
    });

    // 设置弹窗
    $('btnOpenSettings').addEventListener('click', () => {
      renderSettingsPresets();
      openModal('settingsModal');
    });
    $('btnExportAllCsv').addEventListener('click', () => {
      const total = state.sessions.reduce((acc, s) => acc + s.records.length, 0);
      if (total === 0) {
        showToast('暂无可导出的记录');
        return;
      }
      const sorted = [...state.sessions].sort((a, b) => b.date.localeCompare(a.date));
      triggerDownload(buildCsvContent(sorted), '全部特检记录.csv', 'text/csv;charset=utf-8;');
      showToast(`已导出全部 ${total} 条记录`);
    });
    $('btnBackupJson').addEventListener('click', () => {
      triggerDownload(JSON.stringify(state, null, 2), `特检快记备份_${todayIso()}.json`, 'application/json;charset=utf-8;');
      showToast('已下载 JSON 备份');
    });
    $('inpRestoreJson').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          if (!Array.isArray(parsed.sessions)) throw new Error('Invalid format');
          if (!confirm(`确定从备份恢复吗？（包含 ${parsed.sessions.length} 个日程，将覆盖当前数据）`)) return;
          state = normalizeState(parsed);
          saveState();
          renderMain();
          renderSettingsPresets();
          closeModal('settingsModal');
          showToast('已从备份恢复数据');
        } catch (err) {
          showToast('备份文件格式无效');
        } finally {
          e.target.value = '';
        }
      };
      reader.readAsText(file, 'utf-8');
    });

    $('btnAddPresetUnit').addEventListener('click', () => {
      const val = $('inpNewPresetUnit').value.trim();
      if (!val) return;
      mergePresetValue('maintenanceUnits', val);
      $('inpNewPresetUnit').value = '';
      saveState();
      renderSettingsPresets();
      showToast('已添加');
    });

    $('settingsModal').addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-del-preset]');
      if (!delBtn) return;
      const key = delBtn.dataset.delPreset;
      const val = delBtn.dataset.val;
      state.customPresets[key] = state.customPresets[key].filter((x) => x !== val);
      saveState();
      renderSettingsPresets();
    });

    $('btnResetDemo').addEventListener('click', () => {
      if (!confirm('确定载入演示示例吗？当前记录将被替换。')) return;
      clearDraft();
      state = createDemoState();
      saveState();
      renderMain();
      closeModal('settingsModal');
      showToast('已载入演示示例');
    });

    $('btnClearAllData').addEventListener('click', () => {
      if (!confirm('确定清空全部日程和记录吗？清空后将建立一个空白今日日程。')) return;
      clearDraft();
      const freshId = uid('ses');
      state = {
        activeSessionId: freshId,
        demoBannerDismissed: true,
        customPresets: state.customPresets,
        sessions: [
          {
            id: freshId,
            date: todayIso(),
            maintenanceUnit: '',
            unitMeta: {},
            createdAt: Date.now(),
            records: []
          }
        ]
      };
      saveState();
      renderMain();
      closeModal('settingsModal');
      showToast('已清空并创建今日空白日程');
    });

    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.dataset.closeModal));
    });

    $('btnSelectFallbackText').addEventListener('click', () => {
      const ta = $('txtCopyFallback');
      ta.focus();
      ta.select();
    });
  }

  function registerServiceWorker() {
    if (
      'serviceWorker' in navigator &&
      (location.protocol === 'https:' ||
        location.hostname === 'localhost' ||
        location.hostname === '127.0.0.1')
    ) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  function init() {
    state = loadState();
    ensureTodaySession(false);
    updateLiveClock();
    setInterval(updateLiveClock, 15000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        updateLiveClock();
        if (ensureTodaySession(true)) {
          renderMain();
        }
      }
    });
    bindEvents();
    renderMain();
    probeNotesBridge();
    registerServiceWorker();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
