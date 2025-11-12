import { useEffect, useState } from "react";
import StakingTransaction from "./staking-transaction";
import axios from "axios";
import { showErrorToast, showLoadingToast, showSuccessToast } from "../Utils/toast";
import { BigNumber, ethers, utils } from 'ethers';
import { createPublicClient, http, formatEther } from 'viem'
import {readContract, waitForTransactionReceipt, writeContract } from '@wagmi/core';
import { config } from "../main";
import { ICO } from "../Utils/Configs";
import { useAccount,useBalance } from "wagmi";
import { Loader2,CheckCircle } from 'lucide-react';
import Timer from "../common-layout/timer";
import { useSettings } from "../Context/SettingContext";

const Ico = () => {
  const [activeTab, setActiveTab] = useState("USDT");
  const{address,isConnected} = useAccount()
  const{settings,loading} = useSettings()
  console.log(settings,'settings')
  const tabs = ["USDT", "ETH"];
  const[usdtBalance,setusdtBalance] = useState(0.00)
  const[saleStatus,setsaleStatus] = useState("nosale")
  const[ethBalance,setethBalance] = useState(0.00)
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("USDT");
  const tokenRate = loading ? '0' : settings?.token_price ? parseFloat(settings.token_price) : 0;
  const tokenPriceUSD = 1 / tokenRate;
  const [ethToUsd, setEthToUsd] = useState(0);
  const [usdtToUsd, setusdtToUsd] = useState(0);

  const [usdAmount, setUsdAmount] = useState(0);
  const [ptusd, setPtusd] = useState(0.00);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const[availableTokens,setavailableTokens] = useState(100000000)
  const[minPurchase,setminPurchase] = useState(settings?.sales ? settings.sales[0].min_purchase : 1)
  const[maxPurchase,setmaxPurchase] = useState(settings?.sales ? settings.sales[0].max_purchase : 10000)
const ref_percent = parseFloat(settings?.referral_level1 ?? 3) || 3;
  const urlParams = new URLSearchParams(window.location.search);
  const refId = urlParams.get('ref');
    console.log(refId,'urlparams')
  const[userData,setuserData] = useState([])
  useEffect(() => {
    fetchEthToUsd();

  }, [paymentMethod]);
  useEffect(() => {
    if(tokenRate <= 0){
      console.error('No Active Sale going on, Please try again later');
    }
  },[tokenRate])
  useEffect(() => {
    console.log(refId,'refid')
    const RegisterUser = async () => {
      try {
        const res = await axios.get(
          `${ICO.SERVER_URL}/api/v2/RegisterNewUser`,
          {
            params: {
              wallet_address: address,
              ref_id: refId
            }
          }
        );

        if (res.data.status === true) {
          console.log(res.data);
          setuserData(res.data.userData)
        } else {
          console.warn('Error – unable to register');
          showErrorToast(res.data.msg);
        }
      } catch (err) {
        console.error(err);
        showErrorToast(err?.response?.data?.msg || 'Network error');
      }
    };

    if (address && isConnected) {
      RegisterUser();
    }
  }, [address, isConnected]);
  const fetchEthToUsd = async () => {
    if (paymentMethod === "ETH") {
      try {
        const res = await axios.get(
          `https://min-api.cryptocompare.com/data/price?fsym=ETH&tsyms=USD`
        );
        setEthToUsd(res.data.USD);
      } catch (err) {
        console.error("Failed to fetch ETH to USD:", err);
      }
    }else if(paymentMethod == "USDT"){
      try {
        const res = await axios.get(
          `https://min-api.cryptocompare.com/data/price?fsym=USDT&tsyms=USD`
        );
        setusdtToUsd(res.data.USD);
      } catch (err) {
        console.error("Failed to fetch USDT to USD:", err);
      }
    }
  };
  useEffect(() => {
    const getBalance = async () => {
      try {
        const res = await readContract(config, {
          address: ICO.USDT_CONTRACT,
          abi: ICO.TOKEN_ABI,
          functionName: 'balanceOf',
          args: [address],
        });

        if (res) {
          const bal = parseFloat(res.toString()) / 1e6;
          setusdtBalance(bal.toFixed(2));
        } else {
          setusdtBalance("0.00");
        }
        await axios.get(`${ICO.SERVER_URL}/api/admin/getTokensAvailable`).then((res)=>{
          if(res.data.status == true){
            setavailableTokens(101000000 - parseFloat(res.data.data.total_tokens))
          }else{
            setavailableTokens(101000000)
          }
        })
        console.log(res, 'response');
      } catch (err) {
        console.error('Error fetching balance:', err);
        setusdtBalance("0.00");
      }
    };

    if (address && isConnected) {
      getBalance();
    }else{
        setusdtBalance("0.00");
      
    }
  }, [address,isConnected]);

  const {
    data: balanceData,
    isLoading,
    isError,
  } = useBalance({
    address,
    watch: true,
  });

  useEffect(() => {
    if (isConnected && balanceData?.formatted) {
      setethBalance(balanceData.formatted);
    } else {
      setethBalance("0.00");
    }
  }, [isConnected, balanceData]);
  const handleAmountChange = () => {
    const inputAmount = amount;
    if (!inputAmount || isNaN(inputAmount) || parseFloat(inputAmount) <= 0) {
      setUsdAmount(0);
      setPtusd(0);
      return;
    }

    let usd = 0;
    if (paymentMethod === "ETH") {
      usd = parseFloat(inputAmount) * ethToUsd;
    } else if (paymentMethod === "USDT") {
      usd = parseFloat(inputAmount) * usdtToUsd;
    }

    const calculatedPtusd = usd * tokenRate;

    setUsdAmount(usd);
    setPtusd(calculatedPtusd.toFixed(2));
  };

  useEffect(() => {
    handleAmountChange();
  }, [paymentMethod, amount, ethToUsd, usdtToUsd, tokenRate]);
  const formatNumber = (num) => {
    if (isNaN(num)) return "0.00";
    if (num >= 1_000_000_000) {
      return (num / 1_000_000_000).toFixed(2) + "B";
    } else if (num >= 1_000_000) {
      return (num / 1_000_000).toFixed(2) + "M";
    } else if (num >= 1_000) {
      return (num / 1_000).toFixed(2) + "K";
    } else {
      return num.toFixed(2);
    }
  };



  const paywithWallet = async()=>{
    try{
      if (ptusd < minPurchase) {
        showErrorToast('Minimum Purchase value is 1 PTC');
        return
      };
      if (ptusd > maxPurchase) {
        showErrorToast(`Maximum Purchase value per transaction is ${maxPurchase} PTC`);
        return
      };
      if(!address || !isConnected){
        showErrorToast('Please Connect your Wallet and Try Again');
        return
      }
      console.log(amount,usdtBalance,ethBalance)
      if(paymentMethod == 'USDT' && parseFloat(amount) >= parseFloat(usdtBalance)){
        showErrorToast('Insufficient USDT Balance to Purchase PTC');
        return
      }else if(paymentMethod == 'ETH' && parseFloat(amount) >= parseFloat(ethBalance)){
        showErrorToast('Insufficient ETH Balance to Purchase PTC');
        return
      }
      setIsSubmitting(true);
      showLoadingToast('Please wait while Transaction is in Progress!!!');
      let cryptoAmount;
      cryptoAmount = paymentMethod == 'ETH' ? ethers.utils.parseEther(amount.toString()) : (amount * 10 ** 6).toString();
      const tokenAmount = ethers.utils.parseEther(ptusd.toString())

      console.log('Parsed amounts:', {
          cryptoAmount: cryptoAmount.toString()
      });

      const bodyParams = {
          index: paymentMethod === "ETH" ? 0 : 1,
          address,
          caller: address,
          amount: cryptoAmount.toString(),
      };

      console.log(bodyParams, 'body params');

      const signature = await axios.post(`${ICO.SERVER_URL}/api/v2/createSign`, bodyParams).then((resp) => {
          if (resp.data.status == true) {
              return resp.data.signature;
          } else {
              return null;
          }
      });

      if (!signature) {
          showErrorToast('Signature Verification Failed');
          return;
      }
      console.log('Signature:', signature);
      if (paymentMethod == 'USDT') {
        const allowance = await readContract(config, {
            abi: ICO.TOKEN_ABI,
            address: ICO.USDT_CONTRACT,
            functionName: "allowance",
            args: [address, ICO.ICO_CONTRACT],
        });

        console.log("Current Allowance:", ethers.utils.formatEther(allowance), "USDT");

        if (allowance < parseFloat(cryptoAmount)) {
            console.log("Approving tokens...");
            const approveTx = await writeContract(config, {
                abi: ICO.TOKEN_ABI,
                address: ICO.USDT_CONTRACT,
                functionName: "approve",
                args: [ICO.ICO_CONTRACT, cryptoAmount],
                gasLimit: "200000",
            });

            await waitForTransactionReceipt(config, {
                hash: approveTx,
                confirmations: 1,
            });

            console.log(approveTx, 'hash for USDT approval');
            console.log("Approval successful!");
        } else {
            console.log("Approval already exists, skipping...");
        }
            let hash = await writeContract(config, {
                abi: ICO.ICO_ABI,
                address: ICO.ICO_CONTRACT,
                functionName: "buyToken",
                args: [
                    address,
                    1,
                    cryptoAmount,
                    signature,
                ],
                gasLimit: "200000",
            });
            hash = await waitForTransactionReceipt(config, {
                hash: hash,
                confirmations: 1,
            });
            console.log(hash, 'hash for USDT purchase');


        if (hash.status == 'success') {
            const successParams = {
                address,
                CryptoValue: amount,
                payment_type: paymentMethod,
                PTC_tokens: ptusd,
                transHash: hash.transactionHash,
                USDvalue_of_crypto_purchased: ptusd * 0.5,
                sale_type:'presale',
                referrer_bonus: userData.referred_by !== 'ADMIN'
                ? (ptusd * ref_percent) / 100
                : 0,
                referrer_address:userData.referred_by == 'ADMIN' ? ICO.OWNER_WALLET : userData.referrer_address,
            };
            console.log(successParams,'success Parms')
            const saveData = await axios.post(`${ICO.SERVER_URL}/api/v2/savePurchases`, successParams);
            if (saveData.data.status == true) {
                showSuccessToast(`${ptusd} PTC Tokens Purchased Successfully!!!!`);
                setTimeout(() => {
                  window.location.reload()
                }, 500);
            } else {
                showErrorToast('Something went wrong..Please try Again later');
                return;
            }
        }
    } else if (paymentMethod == "ETH") {
        let hashes = await writeContract(config, {
            abi: ICO.ICO_ABI,
            address: ICO.ICO_CONTRACT,
            functionName: "buyToken",
            args: [
                address,
                0,
                tokenAmount,
                signature,
            ],
            gasLimit: "200000",
            value: cryptoAmount,
        });

        hashes = await waitForTransactionReceipt(config, {
            hash: hashes,
            confirmations: 1,
        });

        console.log(hashes, "hash for ETH purchase");
        if (hashes.status == 'success') {
          const successParams = {
            address,
            CryptoValue: amount,
            payment_type: paymentMethod,
            PTC_tokens: ptusd,
            transHash: hashes.transactionHash,
            USDvalue_of_crypto_purchased: ptusd * 0.5,
            sale_type:'presale',
            referrer_bonus: userData.referred_by !== 'ADMIN'
            ? (ptusd * ref_percent) / 100
            : 0,
            referrer_address:userData.referred_by == 'ADMIN' ? ICO.OWNER_WALLET : userData.referrer_address,
          };
            const saveData = await axios.post(`${ICO.SERVER_URL}/api/v2/savePurchases`, successParams);
            if (saveData.data.status == true) {
                showSuccessToast(`${ptusd} PTC Tokens Purchased Successfully!!!!`);
                setTimeout(() => {
                  window.location.reload()
                }, 500);
            } else {
                showErrorToast('Something went wrong..Please try Again later');
                return;
            }
        }
    } else {
        showErrorToast('Invalid Payment Method Chosen');
        return;
    }
    }catch(err){
        if (
      err?.code === 4001 || // Standard MetaMask error code for user rejection
      err?.message?.toLowerCase().includes("user denied") ||
      err?.message?.toLowerCase().includes("user rejected")
    ) {
      showErrorToast("Transaction cancelled !");
    } else {
      showErrorToast("Something went wrong!!!!");
    }
    }
     finally {
    setIsSubmitting(false);
  }
  }
  console.log("Raw USDT Balance:", usdtBalance);
  console.log("Type:", typeof usdtBalance);
  const isDisabled =
  ptusd < 1 ||
  isSubmitting ||
  !isConnected ||
  !tokenRate ||
  tokenRate <= 0 ||
  availableTokens <= 0 || availableTokens === 0 || availableTokens < ptusd ||
  saleStatus === "nosale" ||
  saleStatus === "ended" ||
  saleStatus === "upcoming";
  return (
    <>
      <section className="hidden flex-col gap-4">
        <div className="bg-cardWhite dark:bg-cardBlue px-5 py-6.5 rounded-lg pb-[75px] shadow-[25px_25px_80px_10px_rgba(0,0,0,0.08)] dark:border dark:border-darkBorder">
          <h3 className="text-2xl font-medium text-skyblue dark:text-white mb-6">
            Buy Tokens
          </h3>
          <div className="flex flex-col gap-[21px] justify-center items-center w-[402px] mx-auto">
            <ul className="flex justify-center gap-4 bg-emptyRange dark:bg-darkBlueFour rounded-xl p-1 w-full">
              {tabs.map((tab) => (
                <li
                  key={tab}
                  className={`cursor-pointer px-4 py-2 font-medium text-base transition-all w-full rounded-[10px] text-center ${
                    paymentMethod === tab
                      ? "bg-skyblue text-white dark:text-white"
                      : "text-gray-500 dark:text-white hover:text-blue-500"
                  }`}
                  onClick={() => {
                    setPaymentMethod(tab);
                  }}
                >
                  {tab}
                </li>
              ))}
            </ul>
            {/* <div>Timer</div> */}
            <div className="flex items-center gap-2">
              <span className="bg-gradient-to-r from-[#164997] via-[#164997] to-[#007CFF] bg-[267deg] size-6 rounded-full text-white text-[9px] font-medium grid place-content-center">
                PT
              </span>
              <span className="text-base font-normal text-textGrayTwo dark:text-white">
                1 PTC = $0.5
              </span>
            </div>
            <span className="text-base font-normal text-textGrayTwo dark:text-white">
              Buy PTC via ETH or USDT(ERC-20)
            </span>

            <div className="w-full bg-blue-50 dark:bg-blue-900 border-l-4 border-blue-400 dark:border-blue-500 p-3 rounded-md mt-4">
    <span className="text-base font-medium text-blue-800 dark:text-blue-100">
      <strong className="text-red-600 dark:text-red-400">Note *</strong>: Minimum Purchase Amount is <strong>1 PTC</strong>
    </span>
  </div>


            <div className="w-full mb-4">
    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2 text-center">Available Balance</h3>

    <ul className="flex items-stretch gap-4 w-full">
      <li className="flex-1 flex items-center justify-center gap-[10px] border border-skyblue p-4 rounded-lg text-base font-medium bg-white dark:bg-gray-800">
        <span>
          <img
            src="https://www.svgrepo.com/show/367470/eth.svg"
            width={24}
            height={24}
            alt="ETH"
          />
        </span>
        <span className="text-gray-800 dark:text-white">ETH Balance: {ethBalance ? Number(ethBalance).toFixed(2) : 0.00} </span>
      </li>
      <li className="flex-1 min-w-0 flex items-center justify-start gap-3 border border-skyblue p-4 rounded-lg text-base font-medium bg-white dark:bg-gray-800">
    <img
      src="https://www.svgrepo.com/download/375719/usdt-alt.svg"
      width="24"
      height="24"
      alt="USDT"
      className="flex-shrink-0"
    />
  <span className="text-gray-800 dark:text-white w-full">
    USDT Balance: {usdtBalance ? parseFloat(usdtBalance) : "0.00"}
  </span>


  </li>

    </ul>
  </div>
  

  <br/>

      <div className="flex flex-col gap-3 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md w-full">
    {/* Amount Input */}
    <div className="flex flex-col gap-1 ">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Enter amount in {paymentMethod}
      </label>
      <div className="relative">
        <input
          type="number"
          placeholder={`e.g. 100`}
          value={amount}
          disabled={isSubmitting || !isConnected || !address}
          onChange={(e)=>{setAmount(e.target.value);handleAmountChange()}}
          className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-4 py-2 text-base text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-skyblue focus:border-transparent transition-all"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300 text-sm">
          {paymentMethod}
        </span>
      </div>
    </div>

    {/* Calculated Result */}
    <div className="text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 p-3 rounded-lg flex items-center justify-between">
      <span>You will receive:</span>
      <span className="font-semibold text-skyblue text-base">{ptusd} PTC</span>
    </div>
  </div>

  <button
    onClick={() => paywithWallet()}
    disabled={ptusd < 1 || isSubmitting ||!isConnected || !tokenRate || tokenRate <= 0}
    className={`text-white text-base font-medium rounded-lg h-9 w-full grid place-content-center transition-all
      ${ptusd < 1 || isSubmitting || !isConnected ? 'bg-skyblue !cursor-not-allowed opacity-60' : 'bg-skyblue hover:bg-skyblue/90 cursor-pointer'}`}
  >
    {isSubmitting ? "Processing..." : !tokenRate || tokenRate <= 0 ? 'No Active sale' : isConnected ? "Buy Token" : "Please connect Wallet"}
  </button>


          </div>
        </div>

        {/* <div className="bg-cardWhite dark:bg-cardBlue px-4 py-5 rounded-lg shadow-[25px_25px_80px_10px_rgba(0,0,0,0.08)] dark:border dark:border-darkBorder">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-skyblue dark:text-white">
              Pre-Sale
            </h3>
            <span className="text-xs font-bold text-success bg-successBg rounded-[40px] p-2">
              Active
            </span>
          </div>

          <ul className="grid grid-cols-3 grid-rows-2 gap-y-6">
            {[...Array(6)].map(() => (
              <li className="flex flex-col items-start justify-baseline gap-2">
                <span className="text-sm font-medium text-subText">
                  Token Price
                </span>
                <span className="text-base text-textGrayTwo font-medium dark:text-white">
                  $0.045
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-1.5 mt-6">
              <div className="flex items-center justify-between">
                  <span className="text-base font-normal text-textGrayTwo dark:text-white">Progress</span>
                  <span className="text-base font-normal text-textGrayTwo dark:text-white">65%</span>
              </div>
              <div className="h-2 bg-emptyRange dark:bg-darkBlueFive rounded-4xl overflow-hidden">
              <div className="h-2 bg-skyblue w-[65%]"></div>
              </div>
          </div>
        </div>
        <div>
          <StakingTransaction/>
        </div> */}
      </section>

      <section>
        <div className="flex flex-col gap-4 bg-cardWhite dark:bg-cardBlue px-5 py-6.5 rounded-lg pb-[75px] shadow-[25px_25px_80px_10px_rgba(0,0,0,0.08)] dark:border dark:border-darkBorder">
          <h3 className="text-2xl font-medium text-skyblue dark:text-white mb-6">
            Buy Tokens
          </h3>
          <div className="flex flex-col justify-center items-center max-w-[31rem] w-full mx-auto">
            <ul className="w-[33.33%] flex justify-center gap-4 bg-[#C5D9F7] dark:bg-[#0D2B59] rounded-xl p-1 w-full">
              {tabs.map((tab) => (
                <li
                  key={tab}
                  className={`cursor-pointer px-4 py-2 font-medium text-base transition-all w-full rounded-[10px] text-center ${
                    paymentMethod === tab
                      ? "bg-skyblue text-white dark:text-white"
                      : "text-gray-500 dark:text-white hover:text-blue-500"
                  }`}
                  onClick={() => {
                    setPaymentMethod(tab);
                  }}
                >
                  {tab}
                </li>
              ))}
            </ul>
          </div>
          <Timer
  startAt={settings?.sales[0]?.start_at}
  endAt={settings?.sales[0]?.end_at}
  onSaleStatusChange={(status) => setsaleStatus(status)}
/>
          <div className="bg-[#E0EAFA] dark:bg-[#0D2B59] p-5 rounded-xl flex flex-col gap-4 max-w-[31rem] mx-auto w-full">
            <div className="flex flex-col gap-1 w-full">
              <label className="text-sm font-medium text-[#121212] dark:text-[#FFFFFF]">
                Enter amount
              </label>
              <div className="relative z-[1]">
               <input
  type="text"
  step="any"
  value={amount}
  disabled={isSubmitting || !isConnected || !address}
onChange={(e) => {
  const value = e.target.value;
  const regex = /^\d*\.?\d{0,4}$/; // digits, optional dot, up to 4 decimals

  if (!regex.test(value)) return; // block invalid input

  // ✅ Always allow empty
  if (value === "") {
    setAmount(value);
    handleAmountChange();
    return;
  }

  // ✅ Allow "." → convert to "0."
  if (value === ".") {
    setAmount("0.");
    handleAmountChange();
    return;
  }

  // ✅ Allow "0" or "0.xxx" or any number ending with "."
  if (value === "0" || value.endsWith(".") || value.startsWith("0.")) {
    setAmount(value);
    handleAmountChange();
    return;
  }

  // ✅ Any positive number > 0
  if (parseFloat(value) > 0) {
    setAmount(value);
    handleAmountChange();
  }
}}

  className={`w-full rounded-lg border border-[#C5D9F7] dark:border-[#007CFF] bg-transparent p-2.5 text-base text-[#121212] dark:text-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-skyblue focus:border-transparent transition-all ${
    isSubmitting || !isConnected || !address
      ? "!cursor-not-allowed opacity-60"
      : "cursor-pointer"
  }`}
/>

                <div className="icon absolute right-0 top-0 w-12 flex justify-center items-center bottom-0 z-[-1]">
                  <img src={`${paymentMethod == 'USDT' ? '/icon/ustd.svg' : 'https://cdn.worldvectorlogo.com/logos/ethereum-eth.svg'}`} className="w-7 h-7 object-contain" alt="icon" />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1 w-full">
              <label className="text-sm font-medium text-[#121212] dark:text-[#FFFFFF]">
              You’ll Receive
              </label>
              <div className="relative z-[1]">
                <input
                  type="text"
                  value={ptusd + ' PTC'}
                  readOnly
                  disabled
                  className="w-full rounded-lg border border-[#C5D9F7] dark:border-[#007CFF] bg-transparent p-2.5 text-base text-[#121212] dark:text-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-skyblue focus:border-transparent transition-all"
                />
                <div className="icon absolute right-0 top-0 w-12 flex justify-center items-center bottom-0 z-[-1]">
                  <img src="/icon/pt.svg" className="w-7 h-7 object-contain" alt="icon" />
                </div>
              </div>
            </div>
            {address && isConnected && userData?.referrer_address && userData.referred_by !== 'ADMIN' && (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      borderRadius: '14px',
      marginTop: '16px',
      fontFamily: 'Inter, sans-serif',
      fontSize: '15px',
      color: '#000',
      background: 'rgba(102, 187, 106, 0.15)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 8px 20px rgba(66, 165, 245, 0.15)',
      border: '1.5px solid rgba(102, 187, 106, 0.3)'
    }}>

      <CheckCircle
        size={28}
        className="text-black dark:text-white"
        strokeWidth={2}
        style={{ flexShrink: 0, filter: 'drop-shadow(0 0 2px rgba(67,160,71,0.6))' }}
      />
      <span className="text-black dark:text-white">
        Referred by:{' '}
        <strong className="text-black dark:text-white" style={{ fontWeight: '600' }}>
          {userData.referrer_address.substring(0, 6)}...
          {userData.referrer_address.slice(-4)}
        </strong>
      </span>
    </div>
  )}
            {/* based on condition enable below div */}
            <ul className="flex flex-col gap-4 list-none p-0">
              <li className="flex items-center justify-between gap-4 px-4">
                <span className="text-base text-[#121212] dark:text-[#FFFFFF]">{`${paymentMethod == 'USDT' ? 'USDT Balance' : paymentMethod == 'ETH' ? 'ETH Balance' : 'Transak Payment'}`} </span>
                <span className="text-base text-[#121212] dark:text-[#FFFFFF]">{paymentMethod === "USDT"
  ? (parseFloat(usdtBalance ?? "0.00")).toFixed(4)
  : paymentMethod === "ETH"
  ? (parseFloat(ethBalance ?? "0.00")).toFixed(4)
  : "Transak Payment"}
</span>
              </li>
              <li className="flex items-center justify-between gap-4 px-4">
                <span className="text-base text-[#121212] dark:text-[#FFFFFF]">1 PTC</span>
                <span className="text-base text-[#121212] dark:text-[#FFFFFF]">{loading 
    ? "loading..." 
    : settings?.token_price 
      ? `${(1 / parseFloat(settings.token_price)).toFixed(2)} $` 
      : "No sale"}</span>
              </li>
              <li className="flex items-center justify-between gap-4 px-4">
                <span className="text-base text-[#121212] dark:text-[#FFFFFF]">Min Purchase</span>
                <span className="text-base text-[#121212] dark:text-[#FFFFFF]">1</span>
              </li>
              <li className="flex items-center justify-between gap-4 px-4">
                <span className="text-base text-[#121212] dark:text-[#FFFFFF]">Max Purchase</span>
                <span className="text-base text-[#121212] dark:text-[#FFFFFF]">10000</span>
              </li>
              <li className="flex items-center justify-between gap-4 px-4">
                <span className="text-base text-[#121212] dark:text-[#FFFFFF]">Available PTC Tokens</span>
                <span className="text-base text-[#121212] dark:text-[#FFFFFF]">{availableTokens || 0} PTC</span>
              </li>
            </ul>
<button
  onClick={() => !isDisabled && paywithWallet()} // prevent accidental clicks
  disabled={isDisabled}
  className={`text-white text-base font-medium rounded-lg h-9 w-full grid place-content-center transition-all
    ${isDisabled ? 'bg-skyblue !cursor-not-allowed opacity-60' : 'bg-skyblue hover:bg-skyblue/90 cursor-pointer'}`}
>
  {isSubmitting
    ? "Processing..."
    : !tokenRate || tokenRate <= 0
    ? "No Active Sale"
    : saleStatus === "nosale" || saleStatus === "ended"
    ? "Sale Ended"
    : saleStatus === "upcoming"
    ? "Sale Not Started"
    : !isConnected
    ? "Connect Wallet"
    : availableTokens <= 0 || availableTokens === 0 || availableTokens < ptusd ? 'Insufficient PTC Tokens' :
    "Buy Token"}
</button>        
   </div>
        </div>
      </section>
    </>
  );
};

export default Ico;
