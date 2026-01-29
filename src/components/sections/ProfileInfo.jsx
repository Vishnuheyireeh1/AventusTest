import { useContext } from "react";
import { AppConfigContext } from "../../context/AppConfigContext";

const ProfileInfo = ({ labels }) => {
  const { data, config } = useContext(AppConfigContext);
  const { theme } = config;
  const { user, purchaseHistory } = data;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Sidebar: Profile Details */}
        <div className="lg:col-span-4 space-y-8">
          <div className="flex items-center gap-6 pb-8 border-b border-stone-100 dark:border-stone-800">
            <div className="h-20 w-20 rounded-2xl bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-3xl">
              👤
            </div>
            <div>
              <h1 className={`${theme.fontPrimary} text-3xl font-bold text-stone-900 dark:text-white`}>
                {user.name}
              </h1>
            </div>
          </div>

          <div className="space-y-6">
            {Object.keys(labels).map((key) => (
              <div key={key}>
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">
                  {labels[key]}
                </p>
                <p className="text-sm font-medium text-stone-800 dark:text-stone-200">
                  {user[key]}
                </p>
              </div>
            ))}
          </div>
          

        </div>

        {/* Main Content: Order History */}
        <div className="lg:col-span-8">
          <div className="space-y-4">
            {purchaseHistory.map((order) => (
              <div 
                key={order.id} 
                className="flex items-center justify-between p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-600 transition-all"
              >
                <div className="flex items-center gap-6">
                  <img src={order.img} alt="" className="w-16 h-16 rounded-xl object-cover bg-stone-50" />
                  <div>
                    <p className="text-xs font-black text-stone-400 tracking-tighter mb-1">{order.id}</p>
                    <p className="font-bold text-stone-900 dark:text-white">{order.item}</p>
                    <p className="text-xs text-stone-500">{order.date}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-bold text-stone-900 dark:text-white mb-2">{order.price}</p>
                  <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                    order.status === 'Delivered' 
                      ? 'bg-green-50 text-green-600 dark:bg-green-900/20' 
                      : 'bg-amber-50 text-amber-600 dark:bg-amber-900/20'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfileInfo;