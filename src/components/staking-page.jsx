import StakingCard from "./staking-card";
import StakingTransaction from "./staking-transaction";

const StakingPage = () => {
  const stakePlans = [
    {
      plan_id:1,planName:"Basic",rewards:8,rewardSplit:"8 % APY",APY:true,duration:1,days:true,minPurchase:1
    },
    {
      plan_id:2,planName:"Growth",rewards:13,rewardSplit:"12% + 1% APY",APY:true,duration:3,days:true,minPurchase:1
    },
    {
      plan_id:3,planName:"Impact",rewards:17.5,rewardSplit:"15% + 2.5% APY",APY:true,duration:6,days:true,minPurchase:1
    },
    {
      plan_id:4,planName:"Legacy",rewards:23,rewardSplit:"18% + 5% APY",APY:true,duration:12,days:true,minPurchase:1
    }
  ]
  return (
    <>
      <div className="flex flex-col gap-4">
        <h2 className="justify-start text-skyblue dark:text-white text-2xl font-bold">
          Stake Plans
        </h2>
        <div className="grid lg:grid-cols-2 md:grid-cols-1 gap-4">
          {[...Array(4)].map((_, index) => (
            <StakingCard key={index} planDetail={stakePlans[index]} />
          ))}
        </div>
        <StakingTransaction />
      </div>
    </>
  );
};

export default StakingPage;
