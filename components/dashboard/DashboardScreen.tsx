
import React from 'react';
import type { User } from '../../App';
import BottomNav from './BottomNav';
import { 
    NovaPayLogo, Headset, QrScan, Bell, Eye, ChevronRight, UserLocation, Bank, Wallet, ChartBar, ArrowDownUp, Dice, Tv, Safe, HandCoins, Users, Grid, Gift, ShieldCheck 
} from '../icons';

interface DashboardScreenProps {
  user: User;
  onLogout: () => void;
}

const Header: React.FC<{ name: string, onLogout: () => void }> = ({ name, onLogout }) => (
    <div className="flex justify-between items-center p-4 bg-white sticky top-0 z-10">
        <div className="flex items-center gap-2">
            <button onClick={onLogout} className="flex items-center gap-2">
                <div className="relative">
                    <NovaPayLogo className="h-9 w-9 text-emerald-500"/>
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white text-[10px] font-bold">2</span>
                </div>
                <p className="font-bold text-gray-800 text-lg">Hi, {name}</p>
            </button>
        </div>
        <div className="flex items-center gap-4 text-gray-600">
            <div className="relative">
                <Headset className="h-6 w-6"/>
                <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-pink-500 text-white text-[8px] font-bold"></span>
            </div>
            <QrScan className="h-6 w-6"/>
            <div className="relative">
                <Bell className="h-6 w-6"/>
                <span className="absolute -top-1 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold">45</span>
            </div>
        </div>
    </div>
);


const BalanceCard: React.FC<{ balance: number }> = ({ balance }) => (
    <div className="mx-4 mt-2 p-5 bg-emerald-500 rounded-2xl text-white shadow-lg">
        <div className="flex justify-between items-center text-sm font-light opacity-90">
            <span>Available Balance</span>
            <Eye className="w-5 h-5"/>
        </div>
        <div className="flex items-center mt-2">
            <p className="text-3xl font-bold tracking-wider">
                {'₦' + balance.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <ChevronRight className="w-5 h-5 ml-1"/>
        </div>
        <div className="flex justify-between items-center mt-4">
            <a href="#" className="text-xs font-semibold hover:underline">Transaction History &gt;</a>
            <button className="bg-white text-emerald-600 font-bold py-2 px-5 rounded-full text-sm shadow-md hover:bg-emerald-50 transition">+ Add Money</button>
        </div>
    </div>
);

const BusinessService: React.FC = () => (
    <div className="mx-4 mt-3 p-3 bg-emerald-50 rounded-xl flex justify-between items-center">
        <div className="flex items-center gap-3">
            <div className="bg-emerald-100 p-2 rounded-lg">
                <Bank className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-sm text-gray-700">Business Service - Today's Sales: <span className="font-bold">₦0.00</span></p>
        </div>
        <ChevronRight className="w-5 h-5 text-gray-400" />
    </div>
);


const QuickActions: React.FC = () => {
    const actions = [
        { icon: UserLocation, label: 'To Nova' },
        { icon: Bank, label: 'To Bank' },
        { icon: Wallet, label: 'Withdraw' },
    ];
    return (
        <div className="mx-4 mt-4 p-4 bg-white rounded-2xl shadow-sm">
            <div className="flex justify-around text-center">
                {actions.map(action => (
                    <div key={action.label} className="flex flex-col items-center gap-2">
                        <div className="bg-gray-100 p-3 rounded-xl">
                            <action.icon className="w-6 h-6 text-gray-700" />
                        </div>
                        <p className="text-xs font-medium text-gray-600">{action.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const ServicesGrid: React.FC = () => {
    const services = [
        { icon: ChartBar, label: 'Airtime', tag: 'Up to 6%' },
        { icon: ArrowDownUp, label: 'Data', tag: 'Up to 6%' },
        { icon: Dice, label: 'Betting' },
        { icon: Tv, label: 'TV' },
        { icon: Safe, label: 'Safebox' },
        { icon: HandCoins, label: 'Loan', tag: 'LoanMore' },
        { icon: Users, label: 'Refer & Earn' },
        { icon: Grid, label: 'More' },
    ];
    return (
        <div className="mx-4 mt-4 p-4 bg-white rounded-2xl shadow-sm">
            <div className="grid grid-cols-4 gap-y-4 text-center">
                {services.map(service => (
                    <div key={service.label} className="flex flex-col items-center gap-2 relative">
                        {service.tag && <span className={`absolute -top-2 right-1 text-[9px] px-1.5 py-0.5 rounded-full text-white ${service.tag === 'LoanMore' ? 'bg-pink-500' : 'bg-red-500'}`}>{service.tag}</span>}
                        <div className="bg-emerald-50 p-4 rounded-full">
                            <service.icon className="w-6 h-6 text-emerald-600" />
                        </div>
                        <p className="text-xs font-medium text-gray-600">{service.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const BonusCard: React.FC = () => (
    <div className="mx-4 mt-4 p-4 bg-white rounded-2xl shadow-sm">
        <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-gray-800">Special Bonus For You</h3>
            <ChevronRight className="w-5 h-5 text-gray-400" />
        </div>
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl flex items-center justify-between overflow-hidden relative">
            <div>
                <h4 className="font-bold text-emerald-800 text-lg">Claim Your Rewards 🎁</h4>
                <p className="text-xs text-emerald-700">Grab FREE coupons & cashbacks!</p>
            </div>
            <div className="absolute -right-6 -bottom-6">
                <div className="relative w-28 h-28">
                     <div className="absolute bottom-6 right-0 w-20 h-20 bg-emerald-200 rounded-full flex items-center justify-center shadow-lg">
                        <ShieldCheck className="w-12 h-12 text-white"/>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const SecurityTest: React.FC = () => (
    <div className="mx-4 mt-4 p-4 bg-white rounded-2xl shadow-sm">
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                <h3 className="font-bold text-gray-800">Security Test</h3>
            </div>
            <button className="text-xs bg-emerald-100 text-emerald-700 font-semibold px-3 py-1 rounded-full">Click for Security</button>
        </div>
        <div className="mt-3 text-sm">
            <p className="text-gray-600">What should I do if my phone gets stolen?</p>
            <p className="text-gray-400 mt-1">A. Block your account, dial *955*131#.</p>
        </div>
    </div>
);


const DashboardScreen: React.FC<DashboardScreenProps> = ({ user, onLogout }) => {
  const userName = user.email.split('@')[0].toUpperCase();
  const balance = 5000.00;

  return (
    <div className="flex flex-col h-screen">
      <Header name={userName} onLogout={onLogout} />
      <main className="flex-1 overflow-y-auto pb-24 bg-gray-50">
        <BalanceCard balance={balance} />
        <BusinessService />
        <QuickActions />
        <ServicesGrid />
        <BonusCard />
        <SecurityTest />
        <div className="h-4"></div>
      </main>
      <BottomNav />
    </div>
  );
};

export default DashboardScreen;
