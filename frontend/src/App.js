import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Html5QrcodeScanner } from 'html5-qrcode';
import './App.css';

const translations = {
  en: {
    title: "SMART PUBLIC DISTRIBUTION SYSTEM",
    subtitle: "SRI SHAKTHI INSTITUTE OF ENGINEERING AND TECHNOLOGY",
    instructionItems: "Select items you want to add to your cart.",
    instructionWeight: "Please enter the required weight.",
    instructionPlaceBag: "Collect your item:",
    bagPlacementTitle: "Bag Placement",
    instructionBag: "Please place your bag in the collection area to continue.",
    bagDetected: "Bag Detected! Proceeding to dispense...",
    countdownLabel: "Time remaining: ",
    placeBagBtn: "Simulate Bag Placement",
    nextItemBtn: "Next Item",
    thankYou: "THANK YOU",
    welcome: "Welcome to our Vending Machine!",
    select: "Please select your preferred language above.",
    startBtn: "Start",
    instructionQr: "Scan your Smart Card or QR Code.",
    scanBtn: "Simulate Scan",
    instructionOtp: "Enter the OTP sent to your registered mobile number.",
    verifyOtp: "Verify OTP",
    otpPlaceholder: "OTP (e.g., 1234)",
    selectItem: "Select Items",
    dispense: "Proceed to Payment",
    addToCart: "Add to Cart",
    cartTitle: "Your Cart",
    cartEmpty: "Your cart is empty.",
    checkout: "Checkout",
    paymentTitle: "Select Payment Mode",
    payUpi: "Pay via UPI (QR)",
    payCash: "Pay with Cash",
    paymentSuccess: "Payment Successful!",
    scanInstructionUpi: "Scan QR with any UPI app to pay",
    verifyPayment: "Payment Completed",
    dispensingTitle: "Dispensing Items...",
    selectAnItem: "Select an Item",
    close: "Close",
    back: "Back",
    home: "Start Over",
    weightLabel: "Enter Weight (Kg):",
    items: [
      { id: 1, name: "Parboiled Rice", min: 1, max: 20, price: 0 },
      { id: 2, name: "Raw Rice", min: 1, max: 10, price: 0 },
      { id: 3, name: "Dhal", min: 1, max: 3, price: 10 },
      { id: 4, name: "Sugar", min: 1, max: 5, price: 20 },
      { id: 5, name: "Wheat", min: 1, max: 10, price: 5 }
    ],
    addMore: "+ Add more",
    cardDetailsTitle: "Smart Card Details",
    cardHolderName: "Card Holder Name",
    familyMembers: "No. of Family Members",
    memberCount: "4",
    cardHolderValue: "SRINATH G",
    continue: "Continue",
    capacityTitle: "Machine Capacity Dashboard",
    totalCapacity: "Total Capacity",
    currentStock: "Current Stock",
    unitKg: "Kg",
    lowStockWarning: "Warning: Low Stock Detected!",
    itemLowStock: "capacity is below 15%!",
    totalPaid: "Total Paid",
    amountDue: "Amount Due"
  },
  ta: {
    title: "ஸ்மார்ட் பொது விநியோக அமைப்பு",
    subtitle: "ஸ்ரீ சக்தி பொறியியல் மற்றும் தொழில்நுட்பக் கல்லூரி",
    instructionItems: "உங்கள் வண்டியில் சேர்க்க வேண்டிய பொருட்களைத் தேர்ந்தெடுக்கவும்.",
    instructionWeight: "தேவையான எடையை உள்ளிடவும்.",
    instructionPlaceBag: "உங்கள் பொருளைப் பெற்றுக்கொள்ளவும்:",
    bagPlacementTitle: "பையை வைத்தல்",
    instructionBag: "தொடர உங்கள் பையை சேகரிப்புப் பகுதியில் வைக்கவும்.",
    bagDetected: "பை கண்டறியப்பட்டது! வழங்கல் தொடங்குகிறது...",
    countdownLabel: "மீதமுள்ள நேரம்: ",
    placeBagBtn: "பையை வைப்பதை உருவகப்படுத்து",
    nextItemBtn: "அடுத்த பொருள்",
    thankYou: "நன்றி",
    welcome: "எங்கள் விற்பனை இயந்திரத்திற்கு வரவேற்கிறோம்!",
    select: "உங்கள் விருப்பமான மொழியை மேலே தேர்ந்தெடுக்கவும்.",
    startBtn: "தொடங்கு",
    instructionQr: "உங்கள் ஸ்மார்ட் கார்டு அல்லது QR குறியீட்டை ஸ்கேன் செய்யவும்.",
    scanBtn: "ஸ்கேனை உருவகப்படுத்து",
    instructionOtp: "உங்கள் பதிவு செய்யப்பட்ட மொபைல் எண்ணிற்கு அனுப்பப்பட்ட OTP ஐ உள்ளிடவும்.",
    verifyOtp: "OTP சரிபார்",
    otpPlaceholder: "OTP (உ.ம்., 1234)",
    selectItem: "பொருள்களைத் தேர்ந்தெடு",
    dispense: "பணம் செலுத்த தொடரவும்",
    addToCart: "கூடையில் சேர்",
    cartTitle: "உங்கள் வண்டி",
    cartEmpty: "வண்டி காலியாக உள்ளது.",
    checkout: "சரிபார்",
    paymentTitle: "கட்டண முறையைத் தேர்ந்தெடுக்கவும்",
    payUpi: "UPI வழியே செலுத்து (QR)",
    payCash: "ரொக்கமாக செலுத்து",
    paymentSuccess: "கட்டணம் முடிந்தது!",
    scanInstructionUpi: "பணம் செலுத்த எந்த UPI ஆப் மூலமும் இந்த QR ஐ ஸ்கேன் செய்யவும்",
    verifyPayment: "பணம் செலுத்திவிட்டேன்",
    dispensingTitle: "பொருட்கள் வழங்கப்படுகின்றன...",
    selectAnItem: "ஒரு பொருளைத் தேர்ந்தெடுக்கவும்",
    close: "மூடு",
    back: "பின்செல்",
    home: "மீண்டும் தொடங்கு",
    weightLabel: "எடையை உள்ளிடவும் (கிலோ):",
    items: [
      { id: 1, name: "புழுங்கல் அரிசி", min: 1, max: 20, price: 0 },
      { id: 2, name: "பச்சரிசி", min: 1, max: 10, price: 0 },
      { id: 3, name: "பருப்பு", min: 1, max: 3, price: 10 },
      { id: 4, name: "சர்க்கரை", min: 1, max: 5, price: 20 },
      { id: 5, name: "கோதுமை", min: 1, max: 10, price: 5 }
    ],
    addMore: "+ மேலும் சேர்க்க",
    cardDetailsTitle: "ஸ்மார்ட் கார்டு விவரங்கள்",
    cardHolderName: "அட்டைதாரர் பெயர்",
    familyMembers: "குடும்ப உறுப்பினர்களின் எண்ணிக்கை",
    memberCount: "4",
    cardHolderValue: "ஸ்ரீநாத் ஜி",
    continue: "தொடரவும்",
    capacityTitle: "இயந்திரத்தின் கொள்ளளவு",
    totalCapacity: "மொத்த கொள்ளளவு",
    currentStock: "தற்போதைய இருப்பு",
    unitKg: "கிலோ",
    lowStockWarning: "எச்சரிக்கை: குறைந்த இருப்பு!",
    itemLowStock: "இருப்பு 15% க்கும் குறைவாக உள்ளது!",
    totalPaid: "செலுத்தப்பட்ட மொத்த தொகை",
    amountDue: "செலுத்த வேண்டிய தொகை"
  },
  hi: {
    title: "स्मार्ट सार्वजनिक वितरण प्रणाली",
    subtitle: "श्री शक्ति इंस्टीट्यूट ऑफ इंजीनियरिंग एंड टेक्नोलॉजी",
    instructionItems: "कार्ट में जोड़ने के लिए आइटम चुनें।",
    instructionWeight: "कृपया आवश्यक वजन दर्ज करें।",
    instructionPlaceBag: "आइटम प्राप्त करें:",
    bagPlacementTitle: "बैग प्लेसमेंट",
    instructionBag: "कृपया जारी रखने के लिए अपना बैग संग्रह क्षेत्र में रखें।",
    bagDetected: "बैग मिल गया! आइटम दिया जा रहा है...",
    countdownLabel: "शेष समय: ",
    placeBagBtn: "बैग रखने का अनुकरण करें",
    nextItemBtn: "अगला आइटम",
    thankYou: "धन्यवाद",
    welcome: "हमारी वेंडिंग मशीन में आपका स्वागत है!",
    select: "कृपया ऊपर अपनी पसंदीदा भाषा चुनें।",
    startBtn: "शुरू करें",
    instructionQr: "अपना स्मार्ट कार्ड या क्यूआर कोड स्कैन करें।",
    scanBtn: "स्कैन का अनुकरण करें",
    instructionOtp: "अपने पंजीकृत मोबाइल नंबर पर भेजा गया ओटीपी दर्ज करें।",
    verifyOtp: "ओटीपी सत्यापित करें",
    otpPlaceholder: "ओटीपी (जैसे, 1234)",
    selectItem: "आइटम चुनें",
    dispense: "भुगतान के लिए आगे बढ़ें",
    addToCart: "कार्ट में जोड़ें",
    cartTitle: "आपका कार्ट",
    cartEmpty: "आपकी गाड़ी खाली है।",
    checkout: "चेकआउट",
    paymentTitle: "भुगतान मोड चुनें",
    payUpi: "UPI के माध्यम से भुगतान करें",
    payCash: "नकद से भुगतान करें",
    paymentSuccess: "भुगतान सफल!",
    scanInstructionUpi: "भुगतान करने के लिए किसी भी UPI ऐप से स्कैन करें",
    verifyPayment: "मैंने भुगतान कर दिया है",
    dispensingTitle: "आइटम प्रदान किए जा रहे हैं...",
    selectAnItem: "एक आइटम चुनें",
    close: "बंद करें",
    back: "वापस",
    home: "शुरू से शुरू करें",
    weightLabel: "वजन दर्ज करें (किग्रा):",
    items: [
      { id: 1, name: "उबला हुआ चावल", min: 1, max: 20, price: 0 },
      { id: 2, name: "कच्चा चावल", min: 1, max: 10, price: 0 },
      { id: 3, name: "दाल", min: 1, max: 3, price: 10 },
      { id: 4, name: "चीनी", min: 1, max: 5, price: 20 },
      { id: 5, name: "गेहूँ", min: 1, max: 10, price: 5 }
    ],
    addMore: "+ और जोड़ें",
    cardDetailsTitle: "स्मार्ट कार्ड विवरण",
    cardHolderName: "कार्ड धारक का नाम",
    familyMembers: "परिवार के सदस्यों की संख्या",
    memberCount: "4",
    cardHolderValue: "श्रीनाथ जी",
    continue: "जारी रखें",
    capacityTitle: "मशीन क्षमता डैशबोर्ड",
    totalCapacity: "कुल क्षमता",
    currentStock: "वर्तमान स्टॉक",
    unitKg: "किग्रा",
    lowStockWarning: "चेतावनी: कम स्टॉक!",
    itemLowStock: "क्षमता 15% से कम है!",
    totalPaid: "कुल भुगतान किया गया",
    amountDue: "देय राशि"
  }
};

const API_BASE_URL = 'http://127.0.0.1:8000';

function App() {
  const [lang, setLang] = useState('en');
  const [currentScreen, setCurrentScreen] = useState('home'); // 'home', 'qr', 'otp', 'items', 'weight', 'cart', 'payment', 'dispensing', 'thankyou'
  const [, setSelectedItemId] = useState(null);
  const [, setWeight] = useState('');
  const [otp, setOtp] = useState('');
  const [scannedUser, setScannedUser] = useState(null);
  const [familyMembers, setFamilyMembers] = useState([]);

  // Cart & Sequential Dispense states
  const [cart, setCart] = useState([]);
  const [dispensingIndex, setDispensingIndex] = useState(0);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [activePaymentMode, setActivePaymentMode] = useState(null);
  const [theme, setTheme] = useState('dark');
  const [scannerStatus, setScannerStatus] = useState('Initializing...');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [itemWeights, setItemWeights] = useState({});
  const [backendItems, setBackendItems] = useState([]);
  const [inventory, setInventory] = useState([
    { id: 1, total: 500, current: 345 },
    { id: 2, total: 500, current: 90 }, // 18% (Below 20% threshold)
    { id: 3, total: 200, current: 180 },
    { id: 4, total: 200, current: 20 }, // 10% (Below 20% threshold)
    { id: 5, total: 300, current: 210 }
  ]);

  // Registration States
  const [isRegistering, setIsRegistering] = useState(false);
  const [registrationStep, setRegistrationStep] = useState('info'); // 'info', 'otp', 'success'
  const [regFormData, setRegFormData] = useState({ cardHolderName: '', cardType: '', cardId: '', mobileNumber: '' });
  const [regOtp, setRegOtp] = useState('');
  const [regMode, setRegMode] = useState('add'); // 'add' or 'remove'
  const [otpSentMessage, setOtpSentMessage] = useState('');

  const fetchItems = () => {
    axios.get(`${API_BASE_URL}/items`)
      .then(response => {
        setBackendItems(response.data);
        setInventory(prev => prev.map(invItem => {
          const bItem = response.data.find(b => b.id === invItem.id);
          return bItem ? { ...invItem, current: bItem.stock_kg } : invItem;
        }));
      })
      .catch(error => {
        console.error("Error fetching data from backend:", error);
      });
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const [bagTimer, setBagTimer] = useState(120);
  const [isBagPlaced, setIsBagPlaced] = useState(false);
  const [activeTimeout, setActiveTimeout] = useState(null);
  const scannerRef = useRef(null);

  React.useEffect(() => {
    let interval;
    if (currentScreen === 'bag-placement' && bagTimer > 0 && !isBagPlaced) {
      interval = setInterval(() => {
        setBagTimer(prev => prev - 1);
      }, 1000);
    } else if (currentScreen === 'bag-placement' && bagTimer === 0) {
      // Reset and go home if timeout
      setCurrentScreen('home');
      setCart([]);
      setBagTimer(120);
      setIsBagPlaced(false);
      setItemWeights({});
    }
    return () => clearInterval(interval);
  }, [currentScreen, bagTimer, isBagPlaced]);

  useEffect(() => {
    if (currentScreen === 'qr') {
      setScannerStatus('Starting Camera...');
      if (scannerRef.current) {
        scannerRef.current.clear().catch(() => { });
        scannerRef.current = null;
      }

      const scanner = new Html5QrcodeScanner("reader", {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0
      });
      scannerRef.current = scanner;

      const onScanSuccess = (decodedText) => {
        setScannerStatus('Card Detected!');
        scanner.clear().then(() => {
          scannerRef.current = null;
          handleQRVerify(decodedText);
        }).catch(err => {
          console.error("Scanner clear error", err);
          scannerRef.current = null;
          handleQRVerify(decodedText);
        });
      };

      const onScanFailure = (error) => {
        // Only log critical errors, ignore 'no qr found' noise
        if (error?.includes && !error.includes("No QR code found")) {
          console.warn("Scan warning:", error);
        }
      };

      try {
        scanner.render(onScanSuccess, onScanFailure);
        setScannerStatus('Ready to Scan');
      } catch (err) {
        setScannerStatus('Camera Error: Check permissions');
        console.error("Scanner render error", err);
      }
    }

    return () => {
      if (scannerRef.current) {
        const s = scannerRef.current;
        scannerRef.current = null;
        s.clear().catch(error => {
          console.error("Failed to clear scanner in cleanup", error);
        });
      }
    };
  }, [currentScreen]);

  const handleQRVerify = (cardId) => {
    if (!cardId) return;
    const cleanId = String(cardId).trim().replace(/[\n\r\t]/g, '');
    console.log("Scanned ID:", cleanId);
    axios.post(`${API_BASE_URL}/verify-card`, { cardId: cleanId })
      .then(res => {
        if (res.data.status === 'success') {
          setScannedUser(res.data);
          // fetch family members
          axios.get(`${API_BASE_URL}/family-members/${encodeURIComponent(res.data.card_id)}`)
            .then(fRes => setFamilyMembers(fRes.data))
            .catch(() => setFamilyMembers([]));
          setCurrentScreen('card-details');
        } else {
          alert(res.data.message);
          setCurrentScreen('home');
        }
      })
      .catch(err => {
        console.error("Verification error:", err);
        const errorMsg = err.response ? `Server Error: ${err.response.status}` : "Network Error: Check if backend is running";
        alert(errorMsg);
        setCurrentScreen('home');
      });
  };


  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const baseTranslations = translations[lang];
  const dynamicItems = baseTranslations.items.map(tItem => {
    const bItem = backendItems.find(b => b.id === tItem.id);
    return bItem ? { ...tItem, price: bItem.price_per_kg } : tItem;
  });
  const t = { ...baseTranslations, items: dynamicItems };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.selectedWeight * item.price), 0);
  };

  const playSuccessSound = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

      const playNote = (freq, startTime, duration) => {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(freq, startTime);
        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(0.2, startTime + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
      };

      // Dual-tone "Payment Received" chime
      playNote(659.25, audioCtx.currentTime, 0.3); // E5
      playNote(880.00, audioCtx.currentTime + 0.15, 0.4); // A5
    } catch (e) {
      console.error("Audio playback failed", e);
    }
  };

  const startDispensing = (mode) => {
    setIsProcessingPayment(true);
    // Sort cart by ID to ensure fixed dispensing order
    const sortedCart = [...cart].sort((a, b) => a.id - b.id);
    const totalAmount = calculateTotal();

    // Call checkout api to update database and record transaction
    axios.post(`${API_BASE_URL}/checkout`, {
      cart: sortedCart,
      cardId: scannedUser.card_id,
      paymentMode: mode
    })
      .then(() => {
        fetchItems();

        if (mode === 'cash') {
          finalizePayment();
        } else {
          setIsProcessingPayment(false);
          setActivePaymentMode('upi');
        }
      })
      .catch(error => {
        console.error("Checkout failed:", error);
        setIsProcessingPayment(false);
      });
  };

  const finalizePayment = () => {
    setIsProcessingPayment(false);
    setActivePaymentMode(null);
    setCurrentScreen('payment-success');
    playSuccessSound();
    setTimeout(() => {
      setBagTimer(120);
      setIsBagPlaced(false);
      setCurrentScreen('bag-placement');
    }, 3000);
  };

  const handleVerifyPayment = () => {
    const totalAmount = calculateTotal();
    axios.post(`${API_BASE_URL}/verify-payment`, {
      cardId: scannedUser.card_id,
      amount: totalAmount
    })
      .then(res => {
        if (res.data.status === 'success') {
          finalizePayment();
        } else {
          alert(res.data.message);
        }
      })
      .catch(err => console.error(err));
  };

  const processNextDispense = (index) => {
    if (index < cart.length) {
      setDispensingIndex(index);
      const timeout = setTimeout(() => {
        processNextDispense(index + 1);
      }, 60000); // 1 minute to dispense each item
      setActiveTimeout(timeout);
    } else {
      setTimeout(() => {
        setCurrentScreen('thankyou');
      }, 1000);
    }
  };

  const handleNextItem = () => {
    if (activeTimeout) {
      clearTimeout(activeTimeout);
      setActiveTimeout(null);
      processNextDispense(dispensingIndex + 1);
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    axios.post(`${API_BASE_URL}/generate-otp`, regFormData)
      .then(res => {
        setOtpSentMessage(res.data.message);
        setRegistrationStep('otp');
      })
      .catch(err => {
        console.error("OTP Error:", err);
        alert("Failed to proceed. Check connection.");
      });
  };

  const handleOtpVerify = () => {
    if (regOtp === '1234') {
      const cleanFormData = {
        cardHolderName: regFormData.cardHolderName.trim(),
        cardType: regFormData.cardType.trim(),
        cardId: regFormData.cardId.trim(),
        mobileNumber: regFormData.mobileNumber.trim()
      };

      const endpoint = regMode === 'add' ? '/register' : '/remove-user';
      axios.post(`${API_BASE_URL}${endpoint}`, cleanFormData)
        .then((res) => {
          if (res.data.status === 'success') {
            setRegistrationStep('success');
            setTimeout(() => {
              setIsRegistering(false);
              setRegistrationStep('info');
              setRegFormData({ cardHolderName: '', cardType: '', cardId: '', mobileNumber: '' });
              setRegOtp('');
            }, 3000);
          } else {
            alert(res.data.message);
          }
        })
        .catch(err => {
          console.error("Action Error:", err);
          alert(err.response?.data?.message || "Action failed.");
        });
    } else {
      alert("Invalid OTP! Try 1234");
    }
  };

  return (
    <div className={`App theme-${theme}`}>
      <header className="App-header">
        {/* ── Home-only controls (hide after Start) ── */}
        {currentScreen === 'home' && (
          <>
            {/* Top-left icon row: Inventory + Register */}
            <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', display: 'flex', gap: '0.6rem', zIndex: 500 }}>

              {/* 📊 Inventory icon button */}
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                title="Inventory"
                style={{
                  width: '2.8rem', height: '2.8rem',
                  borderRadius: '50%',
                  background: isSidebarOpen ? 'rgba(97,218,251,0.35)' : 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(97,218,251,0.5)',
                  color: '#ffffff', fontSize: '1.3rem',
                  cursor: 'pointer', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                  transition: 'background 0.2s ease'
                }}
              >
                📊
              </button>

              {/* 👤 Register icon button */}
              <button
                onClick={() => setIsRegistering(true)}
                title="Register User"
                style={{
                  width: '2.8rem', height: '2.8rem',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#ffffff', fontSize: '1.2rem',
                  cursor: 'pointer', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                  transition: 'background 0.2s ease'
                }}
              >
                👤
              </button>
            </div>

            {/* ── INVENTORY SLIDE-IN PANEL (fixed, full height) ── */}
            {isSidebarOpen && (
              <>
                {/* Dark backdrop — click to close */}
                <div
                  onClick={() => setIsSidebarOpen(false)}
                  style={{
                    position: 'fixed', inset: 0,
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(3px)',
                    zIndex: 8000
                  }}
                />
                {/* Sliding panel */}
                <div style={{
                  position: 'fixed', top: 0, left: 0,
                  width: '400px', maxWidth: '90vw',
                  height: '100vh',
                  background: 'linear-gradient(180deg, #0d0d1f 0%, #111128 100%)',
                  borderRight: '1px solid rgba(97,218,251,0.25)',
                  boxShadow: '8px 0 40px rgba(0,0,0,0.6)',
                  zIndex: 9000,
                  display: 'flex', flexDirection: 'column',
                  animation: 'slideInFromLeft 0.35s cubic-bezier(0.4,0,0.2,1) forwards'
                }}>
                  {/* Panel header */}
                  <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '1.5rem 1.8rem',
                    borderBottom: '1px solid rgba(97,218,251,0.15)',
                    background: 'rgba(97,218,251,0.05)'
                  }}>
                    <strong style={{ color: '#61dafb', fontSize: '1.2rem', fontWeight: 700 }}>
                      📦 {t.capacityTitle}
                    </strong>
                    <button
                      onClick={() => setIsSidebarOpen(false)}
                      style={{ background: 'none', border: 'none', color: '#aaa', fontSize: '1.8rem', cursor: 'pointer', lineHeight: 1, padding: '0 0.2rem' }}
                    >×</button>
                  </div>
                  {/* Panel body */}
                  <div style={{ flex: 1, overflowY: 'auto', padding: '1.8rem' }}>
                    {inventory.map(itemInv => {
                      const item = t.items.find(i => i.id === itemInv.id);
                      const pct = (itemInv.current / itemInv.total) * 100;
                      const color = pct < 20 ? '#ff4757' : pct < 50 ? '#f5a623' : '#61dafb';
                      return (
                        <div key={itemInv.id} style={{ marginBottom: '1.8rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 600 }}>{item?.name}</span>
                            <span style={{ color, fontSize: '0.95rem', fontWeight: 700 }}>{itemInv.current} / {itemInv.total} Kg</span>
                          </div>
                          <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '50px', height: '12px', overflow: 'hidden' }}>
                            <div style={{ width: `${pct}%`, background: color, height: '100%', borderRadius: '50px', boxShadow: `0 0 8px ${color}`, transition: 'width 0.5s ease' }} />
                          </div>
                          <div style={{ marginTop: '0.3rem', textAlign: 'right', fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>
                            {pct.toFixed(0)}% full
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </>
        )}

        {/* Top-Right Controls: Language + Theme — home only */}
        {currentScreen === 'home' && (
          <div className="top-right-controls">
            {/* Language Selector */}
            <div className="language-selector">
              <div
                className="lang-pill"
                style={{
                  transform: `translateX(${lang === 'en' ? '0%' : lang === 'ta' ? '100%' : '200%'})`
                }}
              />
              <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>English</button>
              <button className={lang === 'ta' ? 'active' : ''} onClick={() => setLang('ta')}>தமிழ்</button>
              <button className={lang === 'hi' ? 'active' : ''} onClick={() => setLang('hi')}>हिन्दी</button>
            </div>

            {/* Theme Toggle */}
            <div className="theme-toggle">
              <button onClick={toggleTheme} title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        )}


        {/* Main Content Container */}
        <div className="machine-container">
          {/* Always-visible header: Logo + College + Title */}
          <div className="header-titles" style={{ alignItems: 'center', gap: '0.6rem' }}>
            {/* SIET Logo — bigger, top center */}
            <img
              src="/siet-logo.png"
              alt="SIET Logo"
              style={{
                width: '160px', height: '160px',
                objectFit: 'contain',
                filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.6))',
                marginBottom: '0.5rem'
              }}
            />
            {/* College name — plain text, no box */}
            <p style={{
              margin: 0,
              fontSize: '1.4rem',
              fontWeight: 700,
              color: '#61dafb',
              letterSpacing: '0.04em',
              textAlign: 'center'
            }}>
              {t.subtitle}
            </p>
            {/* Main title */}
            <h1 style={{
              margin: '0.5rem 0 0 0',
              fontSize: '3rem',
              fontWeight: 900,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
              background: 'linear-gradient(90deg, #ff0055 0%, #00d2ff 50%, #ff0055 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'shine 3s linear infinite'
            }}>
              {t.title}
            </h1>
          </div>

          {/* HOME */}
          {currentScreen === 'home' && (
            <>
              {inventory.some(item => (item.current / item.total) < 0.20) && (
                <div className="low-stock-alert" onClick={() => setIsSidebarOpen(true)}>
                  <span className="warning-icon">⚠️</span>
                  <div className="warning-content">
                    <strong>{t.lowStockWarning}</strong>
                    <div className="low-stock-items">
                      {inventory
                        .filter(item => (item.current / item.total) < 0.20)
                        .map(item => t.items.find(i => i.id === item.id)?.name)
                        .join(', ')} {t.itemLowStock}
                    </div>
                  </div>
                </div>
              )}

              {/* 4 Feature Information Cards */}
              <div style={{
                display: 'flex', justifyContent: 'center', gap: '1.5rem',
                flexWrap: 'wrap', margin: '1.5rem 0'
              }}>
                {[
                  {
                    icon: '🪪',
                    title: 'Smart Card Auth',
                    desc: 'Scan your ration card or QR code for instant, secure identity verification.'
                  },
                  {
                    icon: '⚡',
                    title: 'Quick Dispense',
                    desc: 'Select items, set quantities, and collect your ration in minutes — no queues.'
                  },
                  {
                    icon: '🌐',
                    title: 'Multi-Language',
                    desc: 'Use the system in English, Tamil or Hindi — switch anytime from the top bar.'
                  },
                  {
                    icon: '💳',
                    title: 'Secure Payments',
                    desc: 'Pay via UPI QR or cash for paid items. Free ration requires no payment.'
                  },
                ].map(card => (
                  <div key={card.title} style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '20px',
                    padding: '1.5rem 1rem',
                    width: '240px',
                    textAlign: 'center',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                    transition: 'transform 0.3s ease'
                  }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }}>
                      {card.icon}
                    </div>
                    <h3 style={{
                      fontSize: '1.1rem',
                      color: '#ffffff',
                      margin: '0 0 0.8rem 0',
                      fontWeight: '600'
                    }}>
                      {card.title}
                    </h3>
                    <p style={{
                      fontSize: '0.85rem',
                      color: 'rgba(255, 255, 255, 0.65)',
                      margin: 0,
                      lineHeight: '1.4'
                    }}>
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>

              <p className="welcome-text">{t.welcome}</p>
              <p className="select-text">{t.select}</p>
              <div className="machine-panel">
                <button className="action-btn select-btn" onClick={() => setCurrentScreen('qr')}>{t.startBtn}</button>
              </div>
            </>
          )}

          {/* QR SCAN */}
          {currentScreen === 'qr' && (
            <div className="screen-content">
              <h2>Scan Smart Card</h2>
              <p className="instruction-text">Point your QR code at the camera, or use a handheld scanner.</p>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
                {/* 1. Camera Scanner */}
                <div className="qr-scanner-container" style={{ width: '100%', maxWidth: '400px' }}>
                  <div id="reader"></div>
                </div>

                {/* 2. USB Scanner / Manual Input */}
                <div style={{
                  background: 'rgba(255,255,255,0.05)',
                  padding: '1.5rem', borderRadius: '16px',
                  border: '1px solid rgba(97,218,251,0.2)',
                  width: '100%', maxWidth: '400px',
                  textAlign: 'center'
                }}>
                  <p style={{ margin: '0 0 0.8rem 0', fontSize: '0.9rem', color: '#61dafb' }}>
                    Or enter/scan Card ID manually:
                  </p>
                  <input
                    type="text"
                    placeholder="E.g. CARD12345"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleQRVerify(e.target.value);
                        e.target.value = ''; // clear upon submit
                      }
                    }}
                    style={{
                      width: '100%', padding: '0.8rem',
                      fontSize: '1.1rem', textAlign: 'center',
                      background: 'rgba(0,0,0,0.3)',
                      border: '2px solid rgba(97,218,251,0.4)',
                      borderRadius: '8px', color: '#fff',
                      outline: 'none'
                    }}
                  />
                  <p style={{ margin: '0.6rem 0 0 0', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>
                    (Press Enter to verify)
                  </p>
                </div>
              </div>

              <div className="machine-panel" style={{ marginTop: '2rem' }}>
                <button className="action-btn back-btn" onClick={() => setCurrentScreen('home')}>{t.back}</button>
              </div>
            </div>
          )}

          {/* CARD DETAILS — two column layout */}
          {currentScreen === 'card-details' && (
            <div style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
              <h2 style={{ marginBottom: '1rem', fontSize: '1.2rem', textAlign: 'center' }}>{t.cardDetailsTitle}</h2>

              {/* Two-column row */}
              <div style={{ display: 'flex', gap: '1rem', width: '100%', alignItems: 'flex-start' }}>

                {/* LEFT — Card Info (50%) */}
                <div style={{
                  width: '50%', flexShrink: 0,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(97,218,251,0.2)',
                  borderRadius: '14px', padding: '1rem'
                }}>
                  <h3 style={{ color: '#61dafb', marginTop: 0, marginBottom: '0.8rem', fontSize: '0.95rem' }}>🪪 Card Information</h3>
                  {[
                    { label: 'Card Holder', value: scannedUser?.card_holder_name },
                    { label: 'Card ID', value: scannedUser?.card_id },
                    { label: 'Card Type', value: scannedUser?.card_type },
                    { label: 'Mobile', value: scannedUser?.mobile },
                    { label: 'Members', value: familyMembers.length || '—' },
                  ].map(row => (
                    <div key={row.label} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '0.45rem 0',
                      borderBottom: '1px solid rgba(255,255,255,0.07)',
                      fontSize: '0.85rem', gap: '0.5rem'
                    }}>
                      <span style={{ color: 'rgba(255,255,255,0.5)', flexShrink: 0 }}>{row.label}</span>
                      <span style={{ color: '#fff', fontWeight: 600, textAlign: 'right', wordBreak: 'break-all', maxWidth: '60%' }}>{row.value}</span>
                    </div>
                  ))}
                </div>

                {/* RIGHT — Family Members Table (50%) */}
                <div style={{
                  width: '50%', flexShrink: 0,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(97,218,251,0.2)',
                  borderRadius: '14px', padding: '1rem',
                  overflow: 'hidden'
                }}>
                  <h3 style={{ color: '#61dafb', marginTop: 0, marginBottom: '0.8rem', fontSize: '0.95rem' }}>👨‍👩‍👧‍👦 Family Members</h3>
                  {familyMembers.length === 0 ? (
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', textAlign: 'center' }}>No family members found</p>
                  ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid rgba(97,218,251,0.2)' }}>
                          <th style={{ textAlign: 'left', color: '#61dafb', padding: '0.35rem 0.5rem', fontWeight: 600 }}>#</th>
                          <th style={{ textAlign: 'left', color: '#61dafb', padding: '0.35rem 0.5rem', fontWeight: 600 }}>Name</th>
                          <th style={{ textAlign: 'center', color: '#61dafb', padding: '0.35rem 0.5rem', fontWeight: 600 }}>Age</th>
                        </tr>
                      </thead>
                      <tbody>
                        {familyMembers.map((m, i) => (
                          <tr key={i} style={{
                            borderBottom: '1px solid rgba(255,255,255,0.05)',
                            background: i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'transparent'
                          }}>
                            <td style={{ padding: '0.4rem 0.5rem', color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem' }}>{i + 1}</td>
                            <td style={{ padding: '0.4rem 0.5rem', color: '#fff', fontWeight: 500 }}>{m.name}</td>
                            <td style={{ padding: '0.4rem 0.5rem', color: '#61dafb', textAlign: 'center', fontWeight: 600 }}>{m.age}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="machine-panel" style={{ marginTop: '1rem' }}>
                <button className="action-btn dispense-btn" onClick={() => setCurrentScreen('otp')}>{t.continue}</button>
                <button className="action-btn back-btn" onClick={() => setCurrentScreen('qr')}>{t.back}</button>
              </div>
            </div>
          )}


          {/* OTP */}
          {currentScreen === 'otp' && (
            <div className="screen-content">
              <h2>OTP Authentication</h2>
              <p className="instruction-text">{t.instructionOtp}</p>
              <div className="otp-container">
                <input
                  type="text"
                  maxLength="4"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder={t.otpPlaceholder}
                  className="otp-input"
                />
              </div>
              <div className="machine-panel">
                <button
                  className="action-btn dispense-btn"
                  disabled={otp.length !== 4}
                  onClick={() => setCurrentScreen('items')}
                >
                  {t.verifyOtp}
                </button>
                <button className="action-btn back-btn" onClick={() => setCurrentScreen('qr')}>{t.back}</button>
              </div>
            </div>
          )}

          {currentScreen === 'items' && (
            <div className="screen-content items-screen">
              <h2>{t.selectAnItem}</h2>

              {cart.length > 0 && (
                <div className="cart-summary-mini">
                  <span>🛒 {cart.length} item(s) — ₹{calculateTotal().toFixed(2)}</span>
                </div>
              )}

              {/* Horizontal item row */}
              <div className="items-horizontal-container">
                <div className="items-list-horizontal">
                  {t.items.map(item => {
                    const isInCart = cart.find(c => c.id === item.id);
                    const currentWeight = itemWeights[item.id] || '';
                    const isValid = parseFloat(currentWeight) >= item.min && parseFloat(currentWeight) <= item.max;

                    return (
                      <div key={item.id} className={`item-card ${isInCart ? 'in-cart' : ''}`}>
                        {/* Item Name — prominent */}
                        <div style={{ textAlign: 'center' }}>
                          <div className="item-name" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                            {item.name}
                          </div>
                          <div className="item-price-tag" style={{ fontSize: '0.75rem', padding: '0.15rem 0.5rem' }}>
                            {item.price > 0 ? `₹${item.price}/Kg` : 'FREE'}
                          </div>
                        </div>

                        {/* Weight input */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', alignItems: 'center' }}>
                          <label style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.5)' }}>
                            {item.min}–{item.max} kg
                          </label>
                          <input
                            type="number"
                            placeholder="kg"
                            step="1"
                            value={currentWeight}
                            disabled={!!isInCart}
                            onChange={e => setItemWeights({ ...itemWeights, [item.id]: e.target.value })}
                            className={`card-weight-input ${currentWeight && !isValid ? 'invalid' : ''}`}
                            style={{ width: '100%', padding: '0.4rem', fontSize: '0.9rem' }}
                          />
                        </div>

                        {/* Add / Remove button */}
                        {isInCart ? (
                          <button
                            className="action-btn remove-from-cart-btn"
                            style={{ fontSize: '0.75rem', padding: '0.4rem 0.5rem' }}
                            onClick={() => setCart(cart.filter(c => c.id !== item.id))}
                          >✖ Remove</button>
                        ) : (
                          <button
                            className="action-btn add-to-cart-btn"
                            disabled={!isValid}
                            style={{ fontSize: '0.75rem', padding: '0.4rem 0.5rem' }}
                            onClick={() => setCart([...cart, { ...item, selectedWeight: parseFloat(currentWeight) }])}
                          >{t.addToCart}</button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="machine-panel">
                <button className="action-btn back-btn" onClick={() => setCurrentScreen('otp')}>{t.back}</button>
                {cart.length > 0 && (
                  <button className="action-btn dispense-btn" onClick={() => setCurrentScreen('cart')}>
                    {t.checkout} — ₹{calculateTotal().toFixed(2)}
                  </button>
                )}
              </div>
            </div>
          )}


          {/* CHECKOUT + PAYMENT (combined screen) */}
          {currentScreen === 'cart' && (
            <div className="screen-content">
              <h2>Checkout</h2>
              <div className="checkout-layout">

                {/* Cart Items List */}
                <div className="checkout-items-box">
                  <h3>🛒 Your Selected Items</h3>
                  <div className="cart-list">
                    {cart.map((item, idx) => (
                      <div key={idx} className="cart-item">
                        <div className="cart-item-details">
                          <strong>{item.name}</strong>
                          <span className="cart-item-weight">
                            {item.selectedWeight} Kg {item.price > 0 ? `@ ₹${item.price}/Kg` : ''}
                          </span>
                        </div>
                        <div className="cart-item-right">
                          <span className="cart-item-price">
                            {item.price > 0 ? `₹${(item.selectedWeight * item.price).toFixed(2)}` : 'FREE'}
                          </span>
                          <button
                            className="cart-remove-btn"
                            onClick={() => {
                              const updated = cart.filter(c => c.id !== item.id);
                              setCart(updated);
                              if (updated.length === 0) setCurrentScreen('items');
                            }}
                            title="Remove item"
                          >✕</button>
                        </div>
                      </div>
                    ))}
                    <div className="cart-total">
                      <strong>Total Amount:</strong>
                      <span className="grand-total">₹{calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                  <button className="action-btn select-btn" style={{ marginTop: '1rem' }} onClick={() => setCurrentScreen('items')}>
                    {t.addMore || '+ Add More Items'}
                  </button>
                </div>

                {/* Payment Method */}
                <div className="checkout-payment-box">
                  <h3>💳 Select Payment Method</h3>
                  {isProcessingPayment ? (
                    <div className="payment-processing">
                      <div className="loader"></div>
                      <p className="instruction-text">Processing...</p>
                    </div>
                  ) : activePaymentMode === 'upi' ? (
                    <div className="upi-payment-section">
                      <p className="instruction-text">{t.scanInstructionUpi}</p>
                      <p className="payment-amount-display">{t.amountDue}: <strong>₹{calculateTotal().toFixed(2)}</strong></p>
                      <div className="qr-container">
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(`upi://pay?pa=gsrinath222@okaxis&pn=SRINATH .G&am=${calculateTotal().toFixed(2)}&cu=INR`)}`}
                          alt="UPI QR Code"
                          className="payment-qr-image"
                          style={{ border: '8px solid white', borderRadius: '12px' }}
                        />
                        <div style={{ marginTop: '0.8rem', color: '#61dafb', fontWeight: 'bold', fontSize: '0.85rem' }}>
                          UPI ID: gsrinath222@okaxis
                        </div>
                      </div>
                      <button className="action-btn dispense-btn" onClick={handleVerifyPayment}>{t.verifyPayment}</button>
                      <button className="action-btn back-btn" onClick={() => setActivePaymentMode(null)}>{t.back}</button>
                    </div>
                  ) : (
                    <div className="payment-options">
                      <p className="payment-amount-display">{t.amountDue}: <strong>₹{calculateTotal().toFixed(2)}</strong></p>
                      <button className="action-btn coin-btn payment-btn" onClick={() => startDispensing('upi')}>
                        <span className="icon">📱</span> {t.payUpi}
                      </button>
                      <button className="action-btn dispense-btn payment-btn" onClick={() => startDispensing('cash')}>
                        <span className="icon">💵</span> {t.payCash}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PAYMENT SUCCESS */}
          {currentScreen === 'payment-success' && (
            <div className="screen-content success-screen">
              <div className="success-animation-container">
                <div className="gpay-circle">
                  <div className="gpay-tick"></div>
                </div>
                <div className="twinkling-stars">
                  <span className="star" style={{ top: '10%', left: '20%', animationDelay: '0s' }}>✨</span>
                  <span className="star" style={{ top: '30%', left: '80%', animationDelay: '0.2s' }}>✨</span>
                  <span className="star" style={{ top: '70%', left: '15%', animationDelay: '0.4s' }}>✨</span>
                  <span className="star" style={{ top: '80%', left: '75%', animationDelay: '0.6s' }}>✨</span>
                  <span className="star" style={{ top: '40%', left: '50%', animationDelay: '0.8s' }}>✨</span>
                </div>
              </div>
              <h2 className="success-text">{t.paymentSuccess}</h2>
              <div className="success-bill">
                <span className="success-bill-label">{t.totalPaid}</span>
                <span className="success-bill-amount">₹{cart.reduce((sum, item) => sum + (item.price * item.selectedWeight), 0).toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* BAG PLACEMENT */}
          {currentScreen === 'bag-placement' && (
            <div className="screen-content bag-placement-screen">
              <h2>{t.bagPlacementTitle}</h2>
              <p className="instruction-text">{t.instructionBag}</p>
              <div className="bag-timer-container">
                <div className="timer-circle">
                  <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" className="timer-bg" />
                    <circle cx="50" cy="50" r="45" className="timer-progress"
                      style={{ strokeDashoffset: (440 - (440 * bagTimer) / 120) }} />
                  </svg>
                  <div className="timer-text">
                    {Math.floor(bagTimer / 60)}:{(bagTimer % 60).toString().padStart(2, '0')}
                  </div>
                </div>
              </div>
              <div className={`bag-status-indicator ${isBagPlaced ? 'active' : ''}`}>
                {isBagPlaced ? (
                  <div className="indicator-content">
                    <span className="check-icon">✅</span>
                    <p>{t.bagDetected}</p>
                  </div>
                ) : (
                  <div className="indicator-content">
                    <div className="pulse-dot"></div>
                    <p>Waiting for bag...</p>
                  </div>
                )}
              </div>
              <div className="machine-panel">
                {!isBagPlaced && (
                  <button className="action-btn select-btn" onClick={() => {
                    setIsBagPlaced(true);
                    setTimeout(() => { setCurrentScreen('dispensing'); processNextDispense(0); }, 2000);
                  }}>
                    {t.placeBagBtn}
                  </button>
                )}
                <button className="action-btn back-btn" onClick={() => { setCurrentScreen('home'); setCart([]); setItemWeights({}); }}>
                  {t.home}
                </button>
              </div>
            </div>
          )}

          {/* DISPENSING */}
          {currentScreen === 'dispensing' && (
            <div className="screen-content">
              <h2>{t.dispensingTitle}</h2>
              <div className="dispensing-status">
                <p className="instruction-text highlight-instruction">{t.instructionPlaceBag}</p>
                <div className="active-dispense">
                  <div className="dispense-loader"></div>
                  <h3><strong>{cart[dispensingIndex]?.name}</strong> ({cart[dispensingIndex]?.selectedWeight} Kg)</h3>
                </div>
                {dispensingIndex < cart.length - 1 && (
                  <div className="manual-next-container">
                    <button className="action-btn dispense-btn green-glow" onClick={handleNextItem}>
                      {t.nextItemBtn}
                    </button>
                  </div>
                )}
                <div className="queue-list">
                  <p>Queue:</p>
                  {cart.map((item, idx) => (
                    <span key={idx} className={`queue-dot ${idx < dispensingIndex ? 'done' : idx === dispensingIndex ? 'active' : ''}`}></span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* THANK YOU */}
          {currentScreen === 'thankyou' && (
            <div className="screen-content thankyou-screen">
              <p className="instruction-text highlight-instruction">{t.instructionPlaceBag}</p>
              <div className="thankyou-display">
                <h2 className="thankyou-text"><strong>{t.thankYou}</strong></h2>
              </div>
              <div className="machine-panel">
                <button className="action-btn back-btn" onClick={() => {
                  setCurrentScreen('home');
                  setSelectedItemId(null);
                  setWeight('');
                  setCart([]);
                  setDispensingIndex(0);
                  setActivePaymentMode(null);
                }}>
                  {t.home}
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* REGISTRATION MODAL */}
      {isRegistering && (
        <div className="registration-overlay">
          <div className="registration-modal">
            <button className="close-sidebar-btn" style={{ position: 'absolute', top: '1rem', right: '1rem' }} onClick={() => setIsRegistering(false)}>×</button>

            {registrationStep === 'info' && (
              <>
                <h2>{regMode === 'add' ? 'User Registration' : 'Remove User Account'}</h2>
                <div className="mode-toggle" style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
                  <button onClick={() => setRegMode('add')} style={{ padding: '0.5rem 1rem', borderRadius: '20px', border: 'none', cursor: 'pointer', background: regMode === 'add' ? '#61dafb' : '#444', color: regMode === 'add' ? '#282c34' : 'white' }}>Add User</button>
                  <button onClick={() => setRegMode('remove')} style={{ padding: '0.5rem 1rem', borderRadius: '20px', border: 'none', cursor: 'pointer', background: regMode === 'remove' ? '#ff4757' : '#444', color: 'white' }}>Remove User</button>
                </div>
                <form className="registration-form" onSubmit={handleRegisterSubmit}>
                  <div className="form-group">
                    <label>Card Holder Name</label>
                    <input className="form-input" required placeholder="e.g. SRINATH G" value={regFormData.cardHolderName} onChange={(e) => setRegFormData({ ...regFormData, cardHolderName: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Card Type</label>
                    <input className="form-input" required placeholder="e.g. Smart PDS Card" value={regFormData.cardType} onChange={(e) => setRegFormData({ ...regFormData, cardType: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Card ID</label>
                    <input className="form-input" required placeholder="e.g. 123456789" value={regFormData.cardId} onChange={(e) => setRegFormData({ ...regFormData, cardId: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Mobile Number</label>
                    <input className="form-input" required type="tel" placeholder="e.g. 9876543210" value={regFormData.mobileNumber} onChange={(e) => setRegFormData({ ...regFormData, mobileNumber: e.target.value })} />
                  </div>
                  <button type="submit" className="action-btn dispense-btn">Generate OTP</button>
                </form>
              </>
            )}

            {registrationStep === 'otp' && (
              <div className="screen-content">
                <h2>Verify OTP</h2>
                <p className="instruction-text">Enter OTP sent to {regFormData.mobileNumber}</p>
                <div className="otp-simulation-text">{otpSentMessage}</div>
                <div className="otp-container">
                  <input type="text" maxLength="4" value={regOtp} onChange={(e) => setRegOtp(e.target.value.replace(/\D/g, ''))} placeholder="1234" className="otp-input" />
                </div>
                <div className="registration-actions">
                  <button className="action-btn dispense-btn" disabled={regOtp.length !== 4} onClick={handleOtpVerify}>Verify &amp; Register</button>
                  <button className="action-btn back-btn" onClick={() => setRegistrationStep('info')}>Back</button>
                </div>
              </div>
            )}

            {registrationStep === 'success' && (
              <div className="screen-content success-screen" style={{ minHeight: 'auto', gap: '2rem' }}>
                <div className="gpay-circle" style={{ position: 'relative', transform: 'none' }}>
                  <div className="gpay-tick"></div>
                </div>
                <h2 className="success-text" style={{ color: regMode === 'add' ? '#4cd137' : '#ff4757' }}>
                  {regMode === 'add' ? 'Registration Successful!' : 'User Removed!'}
                </h2>
                <p>{regMode === 'add' ? 'User has been added to the database.' : 'User has been deleted from the database.'}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;