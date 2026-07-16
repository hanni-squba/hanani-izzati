import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, Activity, Heart, Eye, BellRing, Navigation, HelpCircle, Volume2, ShieldCheck, Play, Power, Check, Radio
} from 'lucide-react';

export default function Features() {
  // Fall detection simulation state
  const [fallCountdown, setFallCountdown] = useState<number | null>(null);
  const [fallStatus, setFallStatus] = useState<'idle' | 'detecting' | 'alerted' | 'cancelled'>('idle');

  // SOS state
  const [sosActive, setSosActive] = useState(false);

  // Health state
  const [heartRate, setHeartRate] = useState(72);
  const [steps, setSteps] = useState(6420);

  // Night light simulation state
  const [nightModeOn, setNightModeOn] = useState(false);

  // Voice command assistant state
  const [voiceInput, setVoiceInput] = useState<string | null>(null);
  const [voiceReply, setVoiceReply] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  // Gait safety simulation state
  const [gaitScore, setGaitScore] = useState(94);
  const [gaitStatus, setGaitStatus] = useState<'normal' | 'fatigue' | 'unstable'>('normal');

  // Medication reminder simulation state
  const [reminderSelected, setReminderSelected] = useState<string>('Morning Beta-Blocker');
  const [reminderTriggered, setReminderTriggered] = useState(false);

  // Effect for Fall Countdown
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (fallCountdown !== null && fallCountdown > 0) {
      timer = setTimeout(() => {
        setFallCountdown(fallCountdown - 1);
      }, 1000);
    } else if (fallCountdown === 0) {
      setFallStatus('alerted');
      setFallCountdown(null);
    }
    return () => clearTimeout(timer);
  }, [fallCountdown]);

  // Effect for Heart Rate Simulation
  useEffect(() => {
    const hrInterval = setInterval(() => {
      setHeartRate(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const next = prev + change;
        return next > 95 ? 90 : next < 60 ? 65 : next;
      });
      setSteps(prev => prev + Math.floor(Math.random() * 2));
    }, 2500);
    return () => clearInterval(hrInterval);
  }, []);

  const triggerFallSimulation = () => {
    setFallStatus('detecting');
    setFallCountdown(8);
  };

  const cancelFallAlert = () => {
    setFallStatus('cancelled');
    setFallCountdown(null);
  };

  const triggerVoiceCommand = (command: string, reply: string) => {
    setIsListening(true);
    setVoiceInput(command);
    setVoiceReply(null);
    setTimeout(() => {
      setIsListening(false);
      setVoiceReply(reply);
    }, 1200);
  };

  const handleGaitTest = () => {
    // Randomize gait analysis
    const random = Math.floor(Math.random() * 3);
    if (random === 0) {
      setGaitScore(96);
      setGaitStatus('normal');
    } else if (random === 1) {
      setGaitScore(74);
      setGaitStatus('fatigue');
    } else {
      setGaitScore(48);
      setGaitStatus('unstable');
    }
  };

  return (
    <section id="features" className="py-24 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Supercharged with Smart <span className="bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">AI Protection</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-base">
            SafeStep AI is not just a support cane. It’s an advanced, life-saving companion equipped with military-grade sensors and responsive artificial intelligence. Explore our interactive features below.
          </p>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Card 1: AI Fall Detection (Col-span 7 on large, rich interactive) */}
          <div className="lg:col-span-7 bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col justify-between shadow-sm relative overflow-hidden group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 bg-rose-500/10 text-rose-600 rounded-2xl">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div className="flex items-center space-x-2 text-[10px] font-bold tracking-widest uppercase px-3 py-1 bg-rose-600 text-white rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  <span>Interactive Simulator</span>
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white">AI Fall Detection</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Advanced 9-axis gyroscope detects falls instantly. If the user doesn't respond, SafeStep sends emergency coordinates to pre-selected family members and first responders.
                </p>
              </div>
            </div>

            {/* Simulation Interface */}
            <div className="mt-8 p-5 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 shadow-inner">
              {fallStatus === 'idle' && (
                <div className="text-center py-6 space-y-4">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Cane status: <span className="text-emerald-500 font-semibold">Ready and Monitoring</span>
                  </p>
                  <button
                    onClick={triggerFallSimulation}
                    className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-medium text-xs rounded-xl cursor-pointer transition-all active:scale-95 shadow-lg shadow-rose-600/15"
                  >
                    Simulate Fall Incident
                  </button>
                </div>
              )}

              {fallStatus === 'detecting' && (
                <div className="text-center py-4 space-y-4 animate-pulse">
                  <div className="w-12 h-12 bg-red-600/10 text-red-600 rounded-full flex items-center justify-center mx-auto">
                    <Radio className="w-6 h-6 animate-spin" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-red-600">WARNING: Fall Motion Detected!</h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      SafeStep AI is triggering safety protocols in: <span className="font-bold text-base text-zinc-900 dark:text-white">{fallCountdown}s</span>
                    </p>
                  </div>
                  <div className="flex justify-center space-x-3">
                    <button
                      onClick={cancelFallAlert}
                      className="px-5 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-800 font-medium text-xs rounded-lg cursor-pointer"
                    >
                      I am OK (Cancel Alert)
                    </button>
                  </div>
                </div>
              )}

              {fallStatus === 'alerted' && (
                <div className="text-center py-4 space-y-4">
                  <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto shadow-lg glow-led-red">
                    <ShieldAlert className="w-6 h-6 animate-bounce" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-red-600">EMERGENCY DISPATCHED</h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-sm mx-auto mt-1">
                      SOS SMS with GPS Location (3.1579° N, 101.7116° E) sent to: <span className="font-medium text-zinc-900 dark:text-white">Daughter (Amira), Family Doctor, and EMT Services</span>.
                    </p>
                  </div>
                  <button
                    onClick={() => setFallStatus('idle')}
                    className="px-5 py-1.5 bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-300 font-medium text-xs rounded-lg cursor-pointer"
                  >
                    Reset System
                  </button>
                </div>
              )}

              {fallStatus === 'cancelled' && (
                <div className="text-center py-6 space-y-3">
                  <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Alert successfully cancelled. SafeStep returned to Standby.
                  </p>
                  <button
                    onClick={() => setFallStatus('idle')}
                    className="px-4 py-1 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 font-medium text-[10px] rounded"
                  >
                    Continue Monitoring
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Card 2: Emergency SOS Alarm (Col-span 5 on large) */}
          <div className="lg:col-span-5 bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col justify-between shadow-sm relative overflow-hidden group">
            <div className="space-y-4">
              <div className="p-3 bg-red-500/10 text-red-600 rounded-2xl w-fit">
                <BellRing className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white">Emergency SOS Alarm</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  A high-contrast dedicated panic button located on the handle triggers a loud local siren (105dB) to seek nearby help and notifies contacts instantly.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center justify-center p-6 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded-2xl">
              <button
                onClick={() => setSosActive(!sosActive)}
                className={`w-20 h-20 rounded-full flex flex-col items-center justify-center border-4 font-bold text-xs cursor-pointer shadow-lg transition-all duration-300 ${
                  sosActive 
                    ? 'bg-red-600 text-white border-white animate-pulse glow-led-red' 
                    : 'bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-850 text-red-600 border-red-600'
                }`}
              >
                <span>SOS</span>
                <span className="text-[9px] font-normal uppercase tracking-wide mt-0.5">
                  {sosActive ? 'ACTIVE' : 'PRESS'}
                </span>
              </button>
              
              {sosActive ? (
                <div className="mt-4 text-center">
                  <p className="text-xs text-red-500 font-bold animate-bounce uppercase">
                    🚨 Siren Loudly Sounding (105dB)
                  </p>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1">
                    Press again to mute alarm.
                  </p>
                </div>
              ) : (
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-4 text-center">
                  Pressing activates the physical cane speaker and family notification loop.
                </p>
              )}
            </div>
          </div>

          {/* Card 3: GPS Tracking (Col-span 5) */}
          <div className="lg:col-span-5 bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="space-y-4">
              <div className="p-3 bg-sky-500/10 text-sky-600 rounded-2xl w-fit">
                <Navigation className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white">GPS Location Tracking</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Global satellite GPS module integrated within the cane shaft. Allows caregivers to check live location through the companion app anytime with geofencing safe zones.
                </p>
              </div>
            </div>

            {/* Interactive Mock Map */}
            <div className="mt-8 relative h-40 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950">
              <div className="absolute inset-0 opacity-40 dark:opacity-20 bg-[radial-gradient(#d1d5db_1.5px,transparent_1.5px)] [background-size:16px_16px]" />
              
              {/* Map grid lines */}
              <div className="absolute inset-0 flex items-center justify-between pointer-events-none">
                <div className="w-full h-[1px] bg-zinc-200 dark:bg-zinc-800" />
                <div className="w-full h-[1px] bg-zinc-200 dark:bg-zinc-800 translate-y-8" />
                <div className="w-full h-[1px] bg-zinc-200 dark:bg-zinc-800 -translate-y-8" />
              </div>

              {/* Pulsing Pin */}
              <div className="absolute top-[45%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-10 text-center">
                <div className="relative">
                  <div className="absolute -inset-1 rounded-full bg-sky-500/40 animate-ping" />
                  <div className="w-3.5 h-3.5 bg-sky-600 rounded-full border-2 border-white dark:border-zinc-900" />
                </div>
                <span className="block mt-1.5 px-2 py-0.5 bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 text-[9px] font-bold rounded shadow-lg uppercase tracking-wider">
                  SafeStep Live
                </span>
              </div>

              {/* Geo Info Badge */}
              <div className="absolute bottom-2 left-2 right-2 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-zinc-200/50 dark:border-zinc-800/50 flex justify-between items-center text-[10px] sm:text-xs">
                <div className="font-mono text-zinc-600 dark:text-zinc-300 truncate">
                  📍 KLCC Park, Kuala Lumpur
                </div>
                <div className="text-emerald-500 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  <span>GPS Connected</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Health Monitoring (Col-span 7) */}
          <div className="lg:col-span-7 bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="space-y-4">
              <div className="p-3 bg-rose-500/10 text-rose-600 rounded-2xl w-fit">
                <Heart className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white">Health Monitoring</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Equipped with precise bio-sensors embedded in the ergonomic handle. Continuously gathers heart rate, steps, and activity levels, organizing them into helpful diagnostic charts.
                </p>
              </div>
            </div>

            {/* Health Dashboard Simulator */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Bio Stats panel */}
              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider block">Heart Rate</span>
                  <span className="text-2xl font-bold font-mono text-zinc-900 dark:text-white">{heartRate}</span>
                  <span className="text-xs text-zinc-500 ml-1">BPM</span>
                </div>
                <div className="relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-red-500/20 rounded-full animate-ping w-10 h-10 mx-auto" />
                  <div className="p-2 bg-red-100 dark:bg-red-950 text-red-600 rounded-full w-10 h-10 flex items-center justify-center">
                    <Heart className="w-5 h-5 fill-current animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Steps Panel */}
              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider block">Steps Walked</span>
                  <span className="text-2xl font-bold font-mono text-zinc-900 dark:text-white">{steps.toLocaleString()}</span>
                  <span className="text-xs text-zinc-500 ml-1">today</span>
                </div>
                <div className="p-2.5 bg-amber-100 dark:bg-amber-950 text-amber-600 rounded-full w-10 h-10 flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
              </div>

              {/* ECG Wave Form animation */}
              <div className="sm:col-span-2 p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 h-20 flex items-center justify-center overflow-hidden">
                <svg className="w-full h-full text-rose-500 dark:text-rose-400" viewBox="0 0 400 60" fill="none">
                  <path 
                    d="M 0,30 L 120,30 L 130,10 L 140,50 L 150,30 L 170,30 L 180,30 L 190,5 L 200,55 L 210,30 L 230,30 L 400,30" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="animate-pulse"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Card 5: AI Predictive Safety (Col-span 6) */}
          <div className="lg:col-span-6 bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="space-y-4">
              <div className="p-3 bg-amber-500/10 text-amber-600 rounded-2xl w-fit">
                <Activity className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white">AI Predictive Safety</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Continuously analyzes gait cycles, step length, and balancing symmetry in real-time. Gives alert recommendations if fatigue or high fall risks are detected, predicting accidents.
                </p>
              </div>
            </div>

            {/* Gait analyzer simulation */}
            <div className="mt-8 p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-zinc-500">Live Gait Balance Index</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase ${
                  gaitStatus === 'normal' 
                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600' 
                    : gaitStatus === 'fatigue'
                    ? 'bg-amber-100 dark:bg-amber-950 text-amber-600'
                    : 'bg-red-100 dark:bg-red-950 text-red-600'
                }`}>
                  {gaitStatus}
                </span>
              </div>

              {/* Progress bar visualizer */}
              <div className="relative w-full h-3 bg-zinc-100 dark:bg-zinc-900 rounded-full overflow-hidden mb-4">
                <div 
                  className={`h-full transition-all duration-700 rounded-full ${
                    gaitStatus === 'normal' 
                      ? 'bg-emerald-500' 
                      : gaitStatus === 'fatigue'
                      ? 'bg-amber-500'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${gaitScore}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-[11px] text-zinc-400">
                <span>Score: <strong className="text-zinc-900 dark:text-white font-mono">{gaitScore}/100</strong></span>
                <button
                  onClick={handleGaitTest}
                  className="px-3 py-1 bg-zinc-900 hover:bg-rose-600 text-white dark:bg-white dark:hover:bg-rose-500 dark:text-zinc-950 text-[10px] font-semibold rounded cursor-pointer transition-colors"
                >
                  Analyze Current Gait
                </button>
              </div>
            </div>
          </div>

          {/* Card 6: Smart Medication Reminder (Col-span 6) */}
          <div className="lg:col-span-6 bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="space-y-4">
              <div className="p-3 bg-indigo-500/10 text-indigo-600 rounded-2xl w-fit">
                <BellRing className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white">Smart Medication Reminder</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Reminds users on schedule via gentle handle vibrations, glowing colorful LED sequences, and customizable app sound notifications.
                </p>
              </div>
            </div>

            {/* Med Reminder Tool */}
            <div className="mt-8 p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850">
              <div className="flex space-x-2 mb-3">
                {['Morning Beta-Blocker', 'Vitamin D'].map((med) => (
                  <button
                    key={med}
                    onClick={() => {
                      setReminderSelected(med);
                      setReminderTriggered(false);
                    }}
                    className={`px-3 py-1 text-[10px] font-semibold rounded-lg cursor-pointer transition-all ${
                      reminderSelected === med
                        ? 'bg-indigo-600 text-white'
                        : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
                    }`}
                  >
                    {med}
                  </button>
                ))}
              </div>

              {reminderTriggered ? (
                <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 rounded-xl flex items-center justify-between border border-indigo-200/30 text-xs animate-bounce-short">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-600 animate-ping" />
                    <span>⏰ Ringing: take <strong>{reminderSelected}</strong>!</span>
                  </div>
                  <button 
                    onClick={() => setReminderTriggered(false)}
                    className="font-bold text-[10px] px-2 py-0.5 bg-indigo-600 text-white rounded cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              ) : (
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-zinc-400 font-medium">Daily alarm set at: 8:00 AM</span>
                  <button
                    onClick={() => setReminderTriggered(true)}
                    className="px-3 py-1 bg-zinc-900 hover:bg-rose-600 text-white dark:bg-white dark:hover:bg-rose-500 dark:text-zinc-950 text-[10px] font-semibold rounded cursor-pointer"
                  >
                    Simulate Reminder Alarm
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Card 7: LED Night Light (Col-span 6) */}
          <div className="lg:col-span-6 bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col justify-between shadow-sm relative overflow-hidden transition-all duration-500">
            <div className="space-y-4">
              <div className="p-3 bg-amber-500/10 text-amber-500 rounded-2xl w-fit">
                <Eye className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white">LED Night Light</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Built-in bright floodlight that lights up the pavement up to 3 meters ahead. Switches on automatically in poor lighting conditions to guarantee a safe step.
                </p>
              </div>
            </div>

            {/* Night Light Simulator */}
            <div className={`mt-8 p-5 rounded-2xl border transition-all duration-500 ${
              nightModeOn 
                ? 'bg-zinc-950 text-white border-zinc-850 shadow-lg shadow-amber-500/10' 
                : 'bg-white text-zinc-900 border-zinc-200'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold">Simulate Night Mode</span>
                <button
                  onClick={() => setNightModeOn(!nightModeOn)}
                  className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors duration-300 ${
                    nightModeOn ? 'bg-amber-500' : 'bg-zinc-300 dark:bg-zinc-700'
                  }`}
                  aria-label="Toggle Night Light Simulation"
                >
                  <span className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all duration-300 ${
                    nightModeOn ? 'left-6' : 'left-1'
                  }`} />
                </button>
              </div>

              {nightModeOn ? (
                <div className="relative py-4 text-center">
                  <div className="w-4 h-4 rounded-full bg-amber-400 mx-auto glow-led-gold animate-pulse mb-3" />
                  <p className="text-[11px] text-amber-400 font-bold uppercase tracking-widest">
                    ☀️ Path Light Activated
                  </p>
                  <p className="text-[10px] text-zinc-400 max-w-[200px] mx-auto mt-1">
                    Path illuminated ahead with warm 3000K light. Reduces slip hazard.
                  </p>
                </div>
              ) : (
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 text-center py-4">
                  Flip the switch above to darken the simulated room and watch SafeStep’s smart headlight illuminate.
                </p>
              )}
            </div>
          </div>

          {/* Card 8: Voice Assistant (Col-span 6) */}
          <div className="lg:col-span-6 bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="space-y-4">
              <div className="p-3 bg-purple-500/10 text-purple-600 rounded-2xl w-fit">
                <Volume2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white">Voice Assistant</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Features built-in speech recognition. Speak commands directly to the cane handle to call loved ones, query the battery, or adjust lighting hands-free.
                </p>
              </div>
            </div>

            {/* Voice Assistant Simulator */}
            <div className="mt-8 p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850">
              <div className="flex flex-wrap gap-2 mb-4">
                <button
                  onClick={() => triggerVoiceCommand('"How is my battery?"', '"My current battery level is 84%, lasting about 6 more days."')}
                  className="px-2.5 py-1 bg-zinc-100 hover:bg-purple-100 dark:bg-zinc-900 dark:hover:bg-purple-950 text-[10px] text-zinc-700 dark:text-zinc-300 font-semibold rounded-lg cursor-pointer"
                >
                  "Check Battery"
                </button>
                <button
                  onClick={() => triggerVoiceCommand('"Call my daughter Amira."', '"Calling Amira now via connected smartphone..."')}
                  className="px-2.5 py-1 bg-zinc-100 hover:bg-purple-100 dark:bg-zinc-900 dark:hover:bg-purple-950 text-[10px] text-zinc-700 dark:text-zinc-300 font-semibold rounded-lg cursor-pointer"
                >
                  "Call Daughter"
                </button>
                <button
                  onClick={() => triggerVoiceCommand('"Turn on path light."', '"Headlight activated."')}
                  className="px-2.5 py-1 bg-zinc-100 hover:bg-purple-100 dark:bg-zinc-900 dark:hover:bg-purple-950 text-[10px] text-zinc-700 dark:text-zinc-300 font-semibold rounded-lg cursor-pointer"
                >
                  "Path Light"
                </button>
              </div>

              {isListening ? (
                <div className="flex items-center justify-center space-x-2 py-4">
                  <span className="w-1.5 h-6 bg-purple-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-8 bg-purple-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-5 bg-purple-600 rounded-full animate-bounce" />
                  <span className="text-xs text-purple-600 font-bold ml-2">Listening to: {voiceInput}</span>
                </div>
              ) : voiceReply ? (
                <div className="space-y-1.5 py-2">
                  <p className="text-[10px] text-zinc-400">Command: <span className="italic text-zinc-600 dark:text-zinc-300">{voiceInput}</span></p>
                  <p className="text-xs text-purple-600 dark:text-purple-400 font-bold flex items-center gap-1">
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>SafeStep: {voiceReply}</span>
                  </p>
                </div>
              ) : (
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 text-center py-4">
                  Click a command above to test the hands-free voice engine interface.
                </p>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
