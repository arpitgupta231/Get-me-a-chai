import React from 'react'

const Dashboard = ({ donations = [], isLive = false }) => {
  return (
    <div className="flex-1 w-full md:max-w-[360px] border border-zinc-700 rounded-xl bg-zinc-900/70
                    p-3 animate-fade-up-delay-2 flex flex-col">

      {/* Live status header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">Recent Donations</h2>
        <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide">
          <span className={`inline-block w-2 h-2 rounded-full animate-blink ${isLive ? 'bg-red-500' : 'bg-zinc-500'}`} />
          <span className={isLive ? 'text-red-400' : 'text-zinc-400'}>
            {isLive ? 'Live' : 'Ended'}
          </span>
        </span>
      </div>

      {/* Donations list */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-1">
        {donations.map((donation, i) => (
          <div
            key={i}
            className="flex items-center justify-between py-1.5 px-3 rounded-lg
                       hover:bg-white/5 transition-colors duration-150"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-linear-to-br from-amber-400/20 to-amber-600/20
                              border border-amber-500/20 flex items-center justify-center
                              text-xs font-bold text-amber-400">
                {donation.name.charAt(0)}
              </div>
              <span className="text-sm text-white/80 font-medium">{donation.name}</span>
            </div>
            <span className="text-sm font-semibold text-amber-400">
              ₹{donation.amount.toLocaleString('en-IN')}
            </span>
          </div>
        ))}
        {donations.length === 0 && (
          <div className="flex items-center justify-center p-8 h-full text-sm text-zinc-400">
            No donations yet.
          </div>
        )}

      </div>
    </div>
  )
}

export default Dashboard
