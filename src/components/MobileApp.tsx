import React, { useState, useEffect } from 'react';
import { 
  Smartphone, MapPin, Activity, Bell, Battery, Heart, ShieldAlert, CheckCircle2, Navigation, RefreshCw
} from 'lucide-react';

export default function MobileApp() {
  const [activeTab, setActiveTab] = useState<'home' | 'gps' | 'health' | 'meds' | 'battery'>('home');
  const [phonePulse, setPhonePulse] = useState(false);

  // Trigger a subtle pulse animation whenever tab changes
  useEffect(() => {
    setPhonePulse(true);
    const timer = setTimeout(() => setPhonePulse(false), 500);
    return () => clearTimeout(timer);
  }, [activeTab]);

  return (
    <section id="app" className="py-24 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Layout with title left, mockup right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Mobile App Information */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <span className="text-rose-600 dark:text-rose-400 text-xs font-bold uppercase tracking-widest block">
              Companion Dashboard App
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Stay Connected <span className="bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">Anywhere</span>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              SafeStep pairs securely with our free iOS and Android app. Designed with a clear, high-contrast, large-text interface for both seniors and their family caregivers.
            </p>

            <div className="space-y-4 pt-4 text-left max-w-md mx-auto lg:mx-0">
              <div className="flex items-start space-x-3">
                <span className="p-1.5 bg-emerald-500/10 text-emerald-600 rounded-lg mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="text-xs font-bold text-zinc-900 dark:text-white">Real-Time GPS Location Map</h4>
                  <p className="text-[11px] text-zinc-500">Caregivers can view the active location and set custom geofenced safe-boundaries.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="p-1.5 bg-rose-500/10 text-rose-600 rounded-lg mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="text-xs font-bold text-zinc-900 dark:text-white">Immediate Fall Alerts</h4>
                  <p className="text-[11px] text-zinc-500">Pushes emergency notifications directly to family phones with high-priority overriding sounds.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="p-1.5 bg-indigo-500/10 text-indigo-600 rounded-lg mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="text-xs font-bold text-zinc-900 dark:text-white">Medication Reminders Manager</h4>
                  <p className="text-[11px] text-zinc-500">Family members can update dosage timings remotely. Timings sync directly to the cane.</p>
                </div>
              </div>
            </div>

            {/* Quick App Store badges placeholder */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-6">
              <div className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 text-white rounded-xl flex items-center space-x-2 border border-zinc-800 text-left select-none">
                <Smartphone className="w-5 h-5 text-white" />
                <div>
                  <span className="block text-[8px] uppercase text-zinc-400">Download on the</span>
                  <span className="block text-xs font-bold font-display -mt-0.5">App Store</span>
                </div>
              </div>
              <div className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 text-white rounded-xl flex items-center space-x-2 border border-zinc-800 text-left select-none">
                <Smartphone className="w-5 h-5 text-white" />
                <div>
                  <span className="block text-[8px] uppercase text-zinc-400">Get it on</span>
                  <span className="block text-xs font-bold font-display -mt-0.5">Google Play</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic iPhone Simulation */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
            
            {/* Interactive Selector Tabs (beside or above the phone) */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-6 max-w-md">
              {([
                { id: 'home', label: 'Alerts Hub', icon: Bell },
                { id: 'gps', label: 'Live Location', icon: MapPin },
                { id: 'health', label: 'Bio Reports', icon: Activity },
                { id: 'meds', label: 'Med Reminders', icon: CheckCircle2 },
                { id: 'battery', label: 'Battery Check', icon: Battery },
              ] as const).map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center space-x-1.5 cursor-pointer transition-all ${
                      activeTab === tab.id
                        ? 'bg-rose-600 text-white border-rose-600 shadow-md'
                        : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Simulated iPhone Frame */}
            <div className={`w-[290px] h-[580px] bg-zinc-900 border-[8px] border-zinc-950 rounded-[40px] shadow-2xl relative overflow-hidden flex flex-col justify-between transition-all duration-300 ${
              phonePulse ? 'scale-[1.01] rotate-1' : ''
            }`}>
              {/* Speaker & Camera notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-zinc-950 rounded-b-2xl z-40 flex items-center justify-center">
                <div className="w-10 h-1 bg-zinc-800 rounded-full mb-1" />
                <div className="w-2.5 h-2.5 bg-zinc-900 rounded-full ml-2 mb-1" />
              </div>

              {/* Status bar */}
              <div className="pt-7 px-6 flex justify-between items-center text-[10px] text-white font-semibold z-30 font-sans">
                <span>9:41 AM</span>
                <div className="flex items-center space-x-1.5">
                  <span className="text-[8px] px-1 bg-emerald-500 rounded text-black font-extrabold uppercase">BLE 5.3</span>
                  <Battery className="w-4 h-4 text-emerald-500" />
                </div>
              </div>

              {/* App Screen Content Box */}
              <div className="flex-1 bg-zinc-950 p-4 text-white flex flex-col overflow-y-auto font-sans relative">
                
                {/* Active Hub View */}
                {activeTab === 'home' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                      <div>
                        <span className="text-[10px] text-zinc-500 font-bold uppercase block">Secure Connection</span>
                        <h3 className="text-xs font-bold flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span>SafeStep AI Cane</span>
                        </h3>
                      </div>
                      <span className="text-[10px] text-emerald-500 font-mono font-bold">ONLINE</span>
                    </div>

                    {/* Alert Banner */}
                    <div className="p-3 bg-rose-950/40 border border-rose-900/40 rounded-xl space-y-1">
                      <div className="flex items-center space-x-1 text-xs font-bold text-rose-400">
                        <ShieldAlert className="w-3.5 h-3.5 animate-pulse" />
                        <span>Caregiver Emergency Alerts</span>
                      </div>
                      <p className="text-[10px] text-zinc-300 leading-snug">
                        Ready to bypass phone silence protocols. Family safety monitoring is active.
                      </p>
                    </div>

                    {/* Activity Feed */}
                    <div className="space-y-2">
                      <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest block">Activity Logs Today</span>
                      
                      <div className="p-2.5 bg-zinc-900 rounded-lg flex items-start gap-2 border border-zinc-850">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] text-zinc-500">8:00 AM - Schedule</span>
                          <span className="block text-xs font-semibold">Morning Medication Taken</span>
                        </div>
                      </div>

                      <div className="p-2.5 bg-zinc-900 rounded-lg flex items-start gap-2 border border-zinc-850">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] text-zinc-500">7:15 AM - Wellness</span>
                          <span className="block text-xs font-semibold">Cane picked up, morning walk</span>
                        </div>
                      </div>

                      <div className="p-2.5 bg-zinc-900 rounded-lg flex items-start gap-2 border border-zinc-850">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] text-zinc-500 font-bold text-emerald-500 uppercase">Self-Diagnose</span>
                          <span className="block text-xs font-semibold">Cane sensor calibration: Excellent</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* GPS Map View */}
                {activeTab === 'gps' && (
                  <div className="space-y-4">
                    <div className="pb-2 border-b border-zinc-800">
                      <span className="text-[10px] text-zinc-500 font-bold uppercase block">GPS Location</span>
                      <h3 className="text-xs font-bold">Cane Live Coordinate Map</h3>
                    </div>

                    {/* Mini map rendering */}
                    <div className="h-44 rounded-xl relative overflow-hidden bg-zinc-900 border border-zinc-800">
                      {/* Grid lines */}
                      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
                      
                      {/* Safe zone geofence circle */}
                      <div className="absolute top-[45%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-28 h-28 border border-emerald-500/30 bg-emerald-500/5 rounded-full" />

                      {/* Pulsing Pin */}
                      <div className="absolute top-[45%] left-[50%] -translate-x-1/2 -translate-y-1/2 text-center">
                        <div className="relative">
                          <div className="absolute -inset-1 rounded-full bg-rose-500/40 animate-ping" />
                          <div className="w-3 h-3 bg-rose-600 rounded-full border border-white" />
                        </div>
                      </div>

                      {/* Map label */}
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-zinc-950 text-[8px] font-bold uppercase rounded border border-zinc-800">
                        Safe Zone Configured
                      </span>
                    </div>

                    {/* GPS Stats */}
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-zinc-400">
                      <div className="p-2 bg-zinc-900 rounded-lg">
                        <span className="block text-zinc-500">Current Speed</span>
                        <span className="text-xs font-bold text-white">2.2 km/h</span>
                      </div>
                      <div className="p-2 bg-zinc-900 rounded-lg">
                        <span className="block text-zinc-500">Last Synced</span>
                        <span className="text-xs font-bold text-white">42 seconds ago</span>
                      </div>
                      <div className="col-span-2 p-2.5 bg-zinc-900 rounded-lg flex items-center justify-between border border-zinc-850">
                        <span>📍 KLCC Park, Kuala Lumpur</span>
                        <span className="text-emerald-500 font-bold">Safe Zone ✓</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Health Reports View */}
                {activeTab === 'health' && (
                  <div className="space-y-4">
                    <div className="pb-2 border-b border-zinc-800">
                      <span className="text-[10px] text-zinc-500 font-bold uppercase block">Biological Reports</span>
                      <h3 className="text-xs font-bold">Real-time Health Vitals</h3>
                    </div>

                    {/* Stats List */}
                    <div className="space-y-2">
                      <div className="p-2.5 bg-zinc-900 rounded-lg flex justify-between items-center">
                        <div className="flex items-center gap-1.5">
                          <Heart className="w-3.5 h-3.5 text-rose-500 fill-current animate-pulse" />
                          <span className="text-xs font-bold">Heart Rate</span>
                        </div>
                        <span className="font-mono text-xs text-rose-400 font-bold">76 BPM</span>
                      </div>

                      <div className="p-2.5 bg-zinc-900 rounded-lg flex justify-between items-center">
                        <div className="flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 text-amber-500" />
                          <span className="text-xs font-bold">Daily Footing Symmetry</span>
                        </div>
                        <span className="font-mono text-xs text-emerald-400 font-bold">98.4% Normal</span>
                      </div>

                      <div className="p-2.5 bg-zinc-900 rounded-lg flex justify-between items-center">
                        <div className="flex items-center gap-1.5">
                          <Navigation className="w-3.5 h-3.5 text-sky-500" />
                          <span className="text-xs font-bold">Total Step Goal</span>
                        </div>
                        <span className="font-mono text-xs text-zinc-300 font-bold">6,420 / 8,000 steps</span>
                      </div>

                      {/* Progress slider for step goals */}
                      <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: '80.25%' }} />
                      </div>
                    </div>

                    {/* Weekly Insight badge */}
                    <div className="p-2.5 bg-indigo-950/20 border border-indigo-900/35 rounded-xl text-[10px] text-indigo-300">
                      💡 <strong>Weekly Activity Insight:</strong> Active walking steps are up by 12% over last week. Gait speed indicates excellent musculoskeletal health.
                    </div>
                  </div>
                )}

                {/* Medication Reminders View */}
                {activeTab === 'meds' && (
                  <div className="space-y-4">
                    <div className="pb-2 border-b border-zinc-800">
                      <span className="text-[10px] text-zinc-500 font-bold uppercase block">Medication Schedule</span>
                      <h3 className="text-xs font-bold">Prescription Alerts Timers</h3>
                    </div>

                    <div className="space-y-2">
                      <div className="p-2.5 bg-zinc-900 rounded-lg flex justify-between items-center border border-emerald-500/10">
                        <div>
                          <span className="block text-[10px] text-zinc-500">8:00 AM - Every Morning</span>
                          <span className="block text-xs font-bold">Beta-Blocker Capsule</span>
                        </div>
                        <span className="text-[9px] bg-emerald-500/20 text-emerald-500 font-bold px-2 py-0.5 rounded-full uppercase">
                          TAKEN ✓
                        </span>
                      </div>

                      <div className="p-2.5 bg-zinc-900 rounded-lg flex justify-between items-center border border-zinc-800">
                        <div>
                          <span className="block text-[10px] text-zinc-500">1:00 PM - Daily</span>
                          <span className="block text-xs font-bold">Vitamin D 1000IU</span>
                        </div>
                        <span className="text-[9px] bg-indigo-500/20 text-indigo-400 font-bold px-2 py-0.5 rounded-full uppercase">
                          1h remaining
                        </span>
                      </div>

                      <div className="p-2.5 bg-zinc-900 rounded-lg flex justify-between items-center border border-zinc-800">
                        <div>
                          <span className="block text-[10px] text-zinc-500">8:00 PM - Every Night</span>
                          <span className="block text-xs font-bold">Aspirin 75mg tablet</span>
                        </div>
                        <span className="text-[9px] bg-zinc-800 text-zinc-500 font-bold px-2 py-0.5 rounded-full uppercase">
                          Standby
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Battery Status View */}
                {activeTab === 'battery' && (
                  <div className="space-y-4">
                    <div className="pb-2 border-b border-zinc-800">
                      <span className="text-[10px] text-zinc-500 font-bold uppercase block">Battery Diagnostics</span>
                      <h3 className="text-xs font-bold">Active Battery Life</h3>
                    </div>

                    {/* Massive battery indicator */}
                    <div className="p-4 bg-zinc-900 rounded-xl flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-[9px] text-zinc-500 font-bold uppercase">Battery Capacity</span>
                        <span className="block text-2xl font-bold font-mono text-emerald-400">84%</span>
                        <span className="text-[10px] text-zinc-400">approx. 6.5 days remain</span>
                      </div>
                      <div className="w-16 h-8 border-2 border-zinc-700 rounded-lg p-0.5 flex items-center bg-zinc-950 relative">
                        <div className="bg-emerald-500 h-full rounded" style={{ width: '84%' }} />
                        <div className="absolute -right-1.5 w-1 h-3 bg-zinc-700 rounded-r" />
                      </div>
                    </div>

                    {/* Charging stats */}
                    <div className="space-y-2">
                      <div className="p-2 bg-zinc-900 rounded-lg flex justify-between text-[10px] text-zinc-400">
                        <span>Onboard Battery health</span>
                        <span className="text-white font-bold">100% (Premium condition)</span>
                      </div>
                      <div className="p-2 bg-zinc-900 rounded-lg flex justify-between text-[10px] text-zinc-400">
                        <span>Kinetic stride harvester status</span>
                        <span className="text-emerald-500 font-bold">Active charging</span>
                      </div>
                      <div className="p-2.5 bg-zinc-900 rounded-lg flex justify-between text-[10px] text-zinc-400 items-center">
                        <span>Low-power Safety Mode</span>
                        <span className="text-xs text-zinc-500">OFF</span>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Home navigation bar (simulated) */}
              <div className="py-2.5 bg-zinc-950 border-t border-zinc-900 flex justify-around items-center px-4">
                <button 
                  onClick={() => setActiveTab('home')}
                  className={`flex flex-col items-center cursor-pointer transition-colors ${
                    activeTab === 'home' ? 'text-rose-500' : 'text-zinc-500 hover:text-zinc-400'
                  }`}
                >
                  <Bell className="w-4 h-4" />
                  <span className="text-[8px] mt-0.5 uppercase tracking-wider font-bold">Hub</span>
                </button>
                <button 
                  onClick={() => setActiveTab('gps')}
                  className={`flex flex-col items-center cursor-pointer transition-colors ${
                    activeTab === 'gps' ? 'text-rose-500' : 'text-zinc-500 hover:text-zinc-400'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  <span className="text-[8px] mt-0.5 uppercase tracking-wider font-bold">GPS</span>
                </button>
                <button 
                  onClick={() => setActiveTab('health')}
                  className={`flex flex-col items-center cursor-pointer transition-colors ${
                    activeTab === 'health' ? 'text-rose-500' : 'text-zinc-500 hover:text-zinc-400'
                  }`}
                >
                  <Activity className="w-4 h-4" />
                  <span className="text-[8px] mt-0.5 uppercase tracking-wider font-bold">Vitals</span>
                </button>
                <button 
                  onClick={() => setActiveTab('meds')}
                  className={`flex flex-col items-center cursor-pointer transition-colors ${
                    activeTab === 'meds' ? 'text-rose-500' : 'text-zinc-500 hover:text-zinc-400'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-[8px] mt-0.5 uppercase tracking-wider font-bold">Meds</span>
                </button>
              </div>

              {/* Bottom bar indicator line */}
              <div className="pb-1 bg-zinc-950 flex justify-center">
                <div className="w-24 h-1 bg-zinc-800 rounded-full" />
              </div>
            </div>

            {/* Instruction caption */}
            <div className="text-center mt-4">
              <span className="text-[11px] text-zinc-500 flex items-center justify-center gap-1">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
                <span>Simulated live app connection. Click tab triggers above.</span>
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
