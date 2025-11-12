import telescope from "/telescope.gif";
import target from "/target.gif";
import tokenamicsLight from "/tokenamics-light.png";
import tokenamicsDark from "/tokenamics-dark.png";
import basics from "/basics.gif";
import growth from "/growth.gif";
import impact from "/impact.gif";
import legacy from "/legacy.gif";
import arlo from "/arlo.svg";
import arloTwo from "/arlotwo.svg";
import arloThree from "/arlothree.svg";
import "../../App.css";
import Accordion from "../accordian";
import { useTheme } from "../ThemeContext";
import { useNavigate } from "react-router-dom";
import LandingHeader from "./landing-header";
import LandingFooter from "./landing-footer";
import { Button } from "../../components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog"

function LandingPage() {
  const { darkMode } = useTheme();
  const navigate = useNavigate()
  const Tokenomics = [
    {
      key: "1",
      id: "token_name",
      title: "Token Name",
      desc: "PeopleTrust Token",
    },
    {
      key: "2",
      id: "symbol",
      title: "Symbol",
      desc: "PTC",
    },
    {
      key: "3",
      id: "network",
      title: "Network",
      desc: "Ethereum",
    },
    {
      key: "4",
      id: "standard",
      title: "Standard",
      desc: "ERC-20",
    },
    {
      key: "5",
      id: "total_supply",
      title: "Total Supply",
      desc: "100,000,000 PTC",
    },
    {
      key: "6",
      id: "decimals",
      title: "Decimals",
      desc: "18",
    },
  ];

  const Staking = [
    {
      key: "1",
      id: "basic",
      title: "Basic",
      imgSrc: basics,
      lockPeriod: 'Lock Period: 30 days',
      apy: 'APY: 8%',
      bonus: 'Bonus: None',
      features: 'features: Short-term flexibility',
    },
    {
      key: "2",
      id: "growth",
      title: "Growth",
      imgSrc: growth,
      lockPeriod: 'Lock Period: 90 days',
      apy: 'APY: 12%',
      bonus: 'Bonus: 1%',
      features: 'Features: Earn more, stay longer',
    },
    {
      key: "3",
      id: "impact",
      title: "Impact",
      imgSrc: impact,
      lockPeriod: 'Lock Period: 180 days',
      apy: 'APY: 15%',
      bonus: 'Bonus: 2.5%',
      Features: 'features: Earn while funding community microloans',
    },
    {
      key: "4",
      id: "legacy",
      title: "Legacy",
      imgSrc: legacy,
      lockPeriod: 'Lock Period: 30 days',
      apy: 'APY: 8%',
      bonus: 'Bonus: None',
      features: 'Features: Long-term governance rights & highest rewards',
    },
  ];

  return (
    <>
      <LandingHeader />
      <main className="px-4 md:px-6 lg:px-[100px]">
        <section className="py-10 md:py-16 xl:py-32">
          <div className="flex flex-col items-center justify-center gap-4 z-1 relative max-w-[80rem] mx-auto">
            <img src="/icon-1.png" className="hidden xl:block absolute left-0 top-0 max-w-[15rem] w-full" alt="" />
            <img src="/icon-2.png" className="hidden xl:block absolute right-0 top-0 max-w-[15rem] w-full" alt="" />
            <h1 className="text-darkblue dark:text-white text-2xl md:text-[54px] font-bold leading-16 text-center">
              <span className="mb-1.5 bg-gradient-to-r from-[#164997] via-[#164997] to-[#007CFF] bg-[267deg] bg-clip-text text-transparent">
                PTUSD
              </span>
              <br />
              Decentralized Finance <br /> Platform
            </h1>
            <p className="text-base text-textGrayTwo dark:text-white text-center m-0 leading-[1.6] max-w-[600px] font-[300]">
              PeopleTrust DeFi (PTC) is a decentralized finance platform focused
              on providing financial inclusion and sustainable capital access
              for underrepresented populations. By leveraging Ethereum’s
              blockchain technology, PTC facilitates a trustless, transparent,
              and borderless system where users can lend, borrow, stake, and
              participate in governance.
            </p>
            <button onClick={()=>navigate('/dashboard')} className="dark:!bg-[#EFEFEF] !bg-darkblue px-4 py-2 min-h-10 rounded-lg text-base dark:text-[#164997] text-white font-medium cursor-pointer">
              Launch App
            </button>
          </div>
          {/* Hero Section End */}
        </section>

        <section className="py-10 md:py-16">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="px-7.5 py-7 flex flex-col justify-start items-start bg-white dark:bg-[#001432] rounded-[8px] shadow-[25px_25px_80px_10px_rgba(0,0,0,0.08)]">
              <span className="mb-5">
                <img
                  src={telescope}
                  alt=""
                  width={60}
                  height={60}
                  className="w-full h-[60px]"
                />
              </span>
              <h3 className="text-2xl font-medium mb-5 text-darkblue dark:text-white">
                Vision
              </h3>
              <p className="text-base font-light text-textGrayTwo dark:text-white text-left leading-[30px]">
                To build a global financial network where capital acts as a tool
                for empowerment not exploitation. In this system, individuals can
                access credit, earn yield, and participate in governance
                regardless of geography, income, or identity. PeopleTrust
                envisions a future where blockchain eliminates systemic barriers
                to opportunity and where every transaction contributes to
                community well-being and progress.
              </p>
            </div>
            <div className="px-7.5 py-7 flex flex-col justify-start items-start bg-white dark:bg-[#001432] rounded-[8px] shadow-[25px_25px_80px_10px_rgba(0,0,0,0.08)]">
              <span className="mb-5">
                <img
                  src={target}
                  alt=""
                  width={60}
                  height={60}
                  className="w-full h-[60px]"
                />
              </span>
              <h3 className="text-2xl font-medium mb-5 text-darkblue dark:text-white">
                Mission
              </h3>
              <p className="text-base font-light text-textGrayTwo dark:text-white text-left leading-[30px]">
                To democratize access to financial tools by building a
                blockchain-powered ecosystem that offers secure lending, fair
                staking, and transparent governance. Our mission is rooted in
                dismantling financial inequity, providing underbanked
                individuals with equitable access to capital, and creating
                decentralized avenues for wealth generation.
              </p>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-16">
          <div className="grid grid-cols-1">
            <h3 className="text-[40px] font-medium text-darkblue dark:text-skyblue text-center mb-5">
              Tokenomics
            </h3>
            <span className="mb-5 bg-cardWhite dark:bg-darkBlueTwo rounded-lg md:px-[117px] py-8">
              {darkMode
              ?
              <img
                src={tokenamicsDark}
                alt=""
                className="block mx-auto max-w-[80rem] w-full h-auto"
              />
              :
              <img
                src={tokenamicsLight}
                alt=""
                className="block mx-auto max-w-[80rem] w-full h-auto"
              />
              }

            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
            {Tokenomics.map((item) => (
              <div
                key={item.key}
                id={item.id}
                className="p-5 flex flex-col justify-center items-center gap-5 rounded-2xl shadow-[35px_35px_100px_10px_rgba(0,0,0,0.05)] bg-cardWhite dark:bg-darkBlueTwo"
              >
                <h4 className="text-2xl font-medium text-skyblue">
                  {item.title}
                </h4>
                <p className="text-base font-normal text-textGrayTwo dark:text-white">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>


        <section className="roadmap-section" id="roadmap">
          <div className="container-fluid">
            <div className="roadmap-container">
              <div className="section--title section--title__center">
                <h3 className="text-[40px] font-medium text-darkblue dark:text-skyblue text-center mb-5">
                  Roadmap
                </h3>
              </div>

              <div className="roadmap-wrapper">
                <div className="roadmap-card">
                  <div className="left-wrapper"></div>
                  <div
                    className="right-wrapper"
                  >
                    <div className="content-card bg-cardWhite dark:bg-darkBlueTwo">
                      <h6 className="m-0 text-skyblue">Phase 1</h6>
                      <p className="m-0 text-[#121212] dark:text-[#EFEFEF]">
                        <span className="text-[#121212] dark:text-[#EFEFEF]">Q2 2025</span><br />
                        Testnet Launch, Token Pre-Sale, Smart Contract Audit
                      </p>
                    </div>
                  </div>
                </div>

                <div className="roadmap-card">
                  <div
                    className="left-wrapper"
                  >
                    <div className="content-card bg-cardWhite dark:bg-darkBlueTwo">
                      <h6 className="m-0 text-skyblue">Phase 2</h6>
                      <p className="m-0 text-[#121212] dark:text-[#EFEFEF]">
                        <span className="text-[#121212] dark:text-[#EFEFEF]">Q3 2025</span> <br />
                        Mainnet Launch, Staking Live, DAO Governance Start
                      </p>
                    </div>
                  </div>
                  <div className="right-wrapper"></div>
                </div>
                <div className="roadmap-card">
                  <div className="left-wrapper"></div>
                  <div
                    className="right-wrapper"
                  >
                    <div className="content-card bg-cardWhite dark:bg-darkBlueTwo">
                      <h6 className="m-0 text-skyblue">Phase 3</h6>
                      <p className="m-0 text-[#121212] dark:text-[#EFEFEF]">
                        <span className="text-[#121212] dark:text-[#EFEFEF]">Q4 2025</span> <br />
                        Impact Dashboard, Lending DApp, Transak Integration
                      </p>
                    </div>
                  </div>
                </div>

                <div className="roadmap-card">
                  <div
                    className="left-wrapper"
                  >
                    <div className="content-card bg-cardWhite dark:bg-darkBlueTwo">
                      <h6 className="m-0 text-skyblue">Phase 4</h6>
                      <p className="m-0 text-[#121212] dark:text-[#EFEFEF]">
                        <span className="text-[#121212] dark:text-[#EFEFEF]">Q1 2026</span> <br />
                        PTC DAO Treasury, Community Voting Events
                      </p>
                    </div>
                  </div>
                  <div className="right-wrapper"></div>
                </div>
              </div>
            </div>
          </div>
        </section>


        <section className="py-10 md:py-16">
          <h3 className="text-[40px] font-medium text-darkblue dark:text-skyblue text-center mb-[50px]">
            Staking
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 [&>*]:shadow-[35px_35px_100px_10px_#0000001A]">
            {Staking.map((stak) => (
              <li
                key={stak.key}
                id={stak.id}
                className="bg-cardWhite dark:bg-darkBlueTwo px-4 py-7.5 rounded-[28px] flex flex-col justify-start items-start"
              >
                <img
                  src={stak.imgSrc}
                  alt=""
                  width={60}
                  height={60}
                  className="mb-5"
                />
                <h3 className="text-2xl font-medium text-darkblue dark:text-white">
                  {stak.title}
                </h3>
                <ul className="mt-8 [&>*]:text-base [&>*]:text-textGrayTwo [&>*]:dark:text-white [&>*]:font-medium flex flex-col gap-2">
                  <li>{stak.lockPeriod}</li>
                  <li>{stak.apy}</li>
                  <li>{stak.bonus}</li>
                  <li>{stak.features}</li>
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="py-10 md:py-10">
          <h3 className="m-0 mb-8 text-center text-[2.5rem] leading-[1] font-medium text-[#164997] dark:text-[#007CFF]">
          Behind the Vision
          </h3>
          <div className="grid grid-cols-12 gap-4 gap-y-6 xl:gap-4 max-w-[60rem] mx-auto">
          <div className="relative col-span-12 md:col-span-6">
            <img src="/team-1.webp" alt="team" className="w-full h-auto" />

            <div className="absolute left-0 bottom-0 right-0 py-6 px-5 flex flex-col gap-2.5">
              <h6 className="m-0 text-[1.25rem] font-medium leading-[1] text-white">
                Arlo Washington
              </h6>
              <p className="m-0 text-[1rem] font-[300] leading-[1] text-white">
                Founder
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <button className="py-1.5 px-5 bg-[#164997] border border-[#164997] dark:border-transparent rounded-[2rem] w-fit text-white flex items-center gap-2.5">
                    <p className="m-0 text-[1.25rem] leading-[1] text-[#FFFFFF] dark:text-[#007CFF] font-medium">More</p>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </button>
                </DialogTrigger>

                  <DialogContent
                    showCloseButton={false}
                    className="p-0 bg-[#fff] dark:bg-[#001432] sm:max-w-[40rem] max-h-[90vh] overflow-y-auto">
                  <img src="/team-info-icon-1.png" className="hidden sm:block absolute left-0 top-0 max-w-[15rem] md:max-w-[17rem] z-[-1]" />
                  <img src="/team-info-icon-2.png" className="hidden sm:block absolute right-0 top-0 max-w-[10rem] md:max-w-[13rem] z-[-1]" />
                  <div className="flex flex-col gap-4 p-4 lg:p-6">
                    <img src="/arlo.png" className="w-full max-w-[7.5rem] block mx-auto" alt="arlo" />
                    <DialogTitle as="h3" className="m-0 text-center text-[1.125rem] font-medium text-[#181D27] dark:text-[#007CFF]">
                      Arlo Washington
                    </DialogTitle>
                  </div>

                  <div className="flex flex-col gap-4 p-4 lg:p-6">
                    <p className="m-0 text-sm text-[#535862] dark:text-[#FFFFFF] text-center">
                    Arlo Washington is the President and CEO of People Trust Community Federal Credit Union, as well as the founder of multiple People Trust entities dedicated to financial inclusion and community impact in Arkansas, including People Trust Community Loan Fund and Washington Barber College.
                    </p>
                    <p className="m-0 text-sm text-[#535862] dark:text-[#FFFFFF] text-center">
                    He is the Oscar-nominated subject of The Barber of Little Rock, a documentary that highlights his innovative approach to economic empowerment through barbering, financial services, and community development.
                    </p>
                    <p className="m-0 text-sm text-[#535862] dark:text-[#FFFFFF] text-center">
                    Washington currently serves on the Federal Reserve Community Development Advisory Council of Directors, where he advises on policies and strategies that expand access to capital and foster economic opportunity for underserved communities across the United States.
                    </p>
                    <p className="m-0 text-sm text-[#535862] dark:text-[#FFFFFF] text-center">
                    Through his leadership, People Trust has become a national example of how community-driven financial institutions can combine innovation, regulatory compliance, and grassroots engagement to drive inclusive growth.
                    </p>
                  </div>

                  <DialogFooter className="p-4 lg:p-6 border-t border-[#CCE5FF] dark:border-[#00295B]">
                    <DialogClose asChild>
                      <Button variant="outline" className="inline-flex w-full justify-center items-center gap-2 rounded-md bg-[#164997] dark:bg-[#007CFF] border border-[#7F56D9] dark:border-[#007CFF] px-3 py-1.5 text-base font-medium text-white focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-[#164997] data-open:bg-[#164997]">Close</Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
            <div className="relative col-span-12 md:col-span-6">
              <img src="/team-2.webp" alt="team" className="w-full h-auto" />
              <div className="absolute left-0 bottom-0 right-0 py-6 px-5 flex flex-col gap-2.5">
                <h6 className="m-0 text-[1.25rem] font-medium leading-[1] text-[#FFFFFF]">
                Derrick Dickerson
                </h6>
                <p className="m-0 text-[1rem] font-[300] leading-[1] text-[#FFFFFF]">
                CCS
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-10">
          <h3 className="text-[40px] font-medium text-darkblue dark:text-skyblue text-center mb-[50px]">
            FAQs
          </h3>
          <Accordion />
        </section>

        <section className="py-10 md:py-10">
          <div className="max-w-[60rem] mx-auto">
            <div className="bg-[#fff] dark:bg-[#001432] p-2 rounded-lg flex flex-wrap gap-4 items-center">
              <div className="w-full lg:w-[calc(50%-1rem)]">
                <div className="bg-[#164997] overflow-hidden relative darl-bg-[#164997] rounded-lg p-4 lg:p-6 flex flex-col gap-12 min-h-[40.625rem] flex flex-col justify-between">
                  <img src="./round.png" className="max-w-[15rem] absolute right-[-3rem] bottom-[-3rem]" alt="" />
                  <div className="flex flex-col gap-1">
                    <h6 className="m-0 text-[2rem] font-bold text-white">
                    Contact Information
                    </h6>
                    <p className="m-0 text-[1.25rem] text-[#C9C9C9]">
                    Say something to start a live chat!
                    </p>
                  </div>
                  <ul className="flex flex-col gap-8">
                    <li className="hidden items-start gap-3">
                      <svg
                        width="25"
                        height="25"
                        viewBox="0 0 25 25"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-6 h-6"
                      >
                        <path
                          d="M20.5378 11.7783H22.5378C22.5378 6.6483 18.6648 2.7793 13.5278 2.7793V4.7793C17.5898 4.7793 20.5378 7.7223 20.5378 11.7783Z"
                          fill="white"
                        />
                        <path
                          d="M13.5374 8.77954C15.6404 8.77954 16.5374 9.67654 16.5374 11.7795H18.5374C18.5374 8.55454 16.7624 6.77954 13.5374 6.77954V8.77954ZM16.9594 14.2225C16.7672 14.0479 16.5147 13.9547 16.2552 13.9628C15.9957 13.9708 15.7494 14.0794 15.5684 14.2655L13.1754 16.7265C12.5994 16.6165 11.4414 16.2555 10.2494 15.0665C9.05739 13.8735 8.69639 12.7125 8.58939 12.1405L11.0484 9.74654C11.2348 9.56566 11.3435 9.31936 11.3516 9.05974C11.3596 8.80013 11.2663 8.54758 11.0914 8.35554L7.39639 4.29254C7.22143 4.09989 6.97827 3.98304 6.71854 3.9668C6.45882 3.95055 6.20299 4.03619 6.00539 4.20554L3.83539 6.06654C3.6625 6.24005 3.55931 6.47099 3.54539 6.71554C3.53039 6.96554 3.24439 12.8875 7.83639 17.4815C11.8424 21.4865 16.8604 21.7795 18.2424 21.7795C18.4444 21.7795 18.5684 21.7735 18.6014 21.7715C18.8459 21.7578 19.0767 21.6542 19.2494 21.4805L21.1094 19.3095C21.2789 19.1121 21.3647 18.8563 21.3486 18.5966C21.3326 18.3369 21.2159 18.0936 21.0234 17.9185L16.9594 14.2225Z"
                          fill="white"
                        />
                      </svg>

                      <span className="text-[1.25rem] leading-[1] text-[#fff] font-normal">+1012 3456 789</span>
                    </li>
                    <li className="flex items-start gap-3">

                      <svg width="21" height="17" className="w-6 h-6" viewBox="0 0 21 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.5376 0.779297H0.537598V16.7793H20.5376V0.779297ZM18.5376 4.7793L10.5376 9.7793L2.5376 4.7793V2.7793L10.5376 7.7793L18.5376 2.7793V4.7793Z" fill="white"/>
                      </svg>
                      <span className="text-[1.25rem] leading-[1] text-[#fff] font-normal">support@peopletrust.io</span>
                    </li>
                    <li className="flex items-start gap-3">

                      <svg width="25" height="25" className="w-6 h-6" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12.5376 2.2793C10.3504 2.28188 8.25344 3.1519 6.70683 4.69852C5.16021 6.24513 4.29019 8.34205 4.28761 10.5293C4.28499 12.3167 4.86884 14.0556 5.94961 15.4793C5.94961 15.4793 6.17461 15.7755 6.21136 15.8183L12.5376 23.2793L18.8669 15.8145C18.8999 15.7748 19.1256 15.4793 19.1256 15.4793L19.1264 15.477C20.2066 14.054 20.7902 12.3159 20.7876 10.5293C20.785 8.34205 19.915 6.24513 18.3684 4.69852C16.8218 3.1519 14.7249 2.28188 12.5376 2.2793ZM12.5376 13.5293C11.9443 13.5293 11.3642 13.3533 10.8709 13.0237C10.3775 12.6941 9.99303 12.2255 9.76597 11.6773C9.5389 11.1292 9.4795 10.526 9.59525 9.94403C9.71101 9.36208 9.99673 8.82753 10.4163 8.40798C10.8358 7.98842 11.3704 7.7027 11.9523 7.58694C12.5343 7.47119 13.1375 7.5306 13.6857 7.75766C14.2338 7.98472 14.7024 8.36924 15.032 8.86259C15.3617 9.35593 15.5376 9.93595 15.5376 10.5293C15.5366 11.3246 15.2202 12.0871 14.6578 12.6495C14.0954 13.2119 13.333 13.5283 12.5376 13.5293Z" fill="white"/>
                      </svg>

                      <span className="text-[1.25rem] leading-[1] text-[#fff] font-normal">
                      5300 W.65th Street, Little Rock, AR. 72209
                      </span>
                    </li>
                  </ul>

                  <div className="flex items-center gap-4">
                    <div className="icon w-8 h-8 flex items-center justify-center rounded-full bg-[#007CFF]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        aria-hidden="true"
                        role="img"
                        className="w-4 h-4"
                        width="1em"
                        height="1em"
                        viewBox="0 0 16 16"
                      >
                        <path
                          fill="#fff"
                          d="M9.294 6.928L14.357 1h-1.2L8.762 6.147L5.25 1H1.2l5.31 7.784L1.2 15h1.2l4.642-5.436L10.751 15h4.05zM7.651 8.852l-.538-.775L2.832 1.91h1.843l3.454 4.977l.538.775l4.491 6.47h-1.843z"
                        />
                      </svg>
                    </div>
                    <div className="icon w-8 h-8 flex items-center justify-center rounded-full bg-[#007CFF]">
                      <svg width="16" height="16" className="w-4 h-4" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" clipRule="evenodd" d="M4.94555 0.824297C5.74533 0.787479 6.00033 0.779297 8.0376 0.779297C10.0749 0.779297 10.3299 0.788161 11.129 0.824297C11.9281 0.860433 12.4735 0.987933 12.9508 1.17271C13.4506 1.36157 13.904 1.6568 14.279 2.03861C14.6608 2.41293 14.9553 2.86566 15.1435 3.36612C15.329 3.84339 15.4558 4.38884 15.4926 5.18657C15.5294 5.98771 15.5376 6.24271 15.5376 8.2793C15.5376 10.3166 15.5287 10.5716 15.4926 11.3713C15.4565 12.1691 15.329 12.7145 15.1435 13.1918C14.9553 13.6923 14.6603 14.1458 14.279 14.5207C13.904 14.9025 13.4506 15.197 12.9508 15.3852C12.4735 15.5707 11.9281 15.6975 11.1303 15.7343C10.3299 15.7711 10.0749 15.7793 8.0376 15.7793C6.00033 15.7793 5.74533 15.7704 4.94555 15.7343C4.14783 15.6982 3.60237 15.5707 3.1251 15.3852C2.62459 15.197 2.17111 14.902 1.79623 14.5207C1.41467 14.1461 1.1194 13.6929 0.931007 13.1925C0.746234 12.7152 0.619416 12.1698 0.582598 11.372C0.545779 10.5709 0.537598 10.3159 0.537598 8.2793C0.537598 6.24202 0.546461 5.98702 0.582598 5.18793C0.618734 4.38884 0.746234 3.84339 0.931007 3.36612C1.11968 2.86572 1.41518 2.41246 1.79692 2.03793C2.17126 1.65646 2.62428 1.36119 3.12442 1.17271C3.60169 0.987933 4.14714 0.861115 4.94487 0.824297H4.94555ZM11.0683 2.1743C10.2774 2.13816 10.0401 2.13066 8.0376 2.13066C6.0351 2.13066 5.79782 2.13816 5.00692 2.1743C4.27532 2.20771 3.87851 2.32975 3.61396 2.43271C3.26419 2.56907 3.01396 2.73066 2.75146 2.99316C2.50263 3.23524 2.31113 3.52994 2.19101 3.85566C2.08805 4.12021 1.96601 4.51702 1.9326 5.24861C1.89646 6.03952 1.88896 6.2768 1.88896 8.2793C1.88896 10.2818 1.89646 10.5191 1.9326 11.31C1.96601 12.0416 2.08805 12.4384 2.19101 12.7029C2.31101 13.0282 2.5026 13.3234 2.75146 13.5654C2.99351 13.8143 3.28873 14.0059 3.61396 14.1259C3.87851 14.2288 4.27532 14.3509 5.00692 14.3843C5.79782 14.4204 6.03442 14.4279 8.0376 14.4279C10.0408 14.4279 10.2774 14.4204 11.0683 14.3843C11.7999 14.3509 12.1967 14.2288 12.4612 14.1259C12.811 13.9895 13.0612 13.8279 13.3237 13.5654C13.5726 13.3234 13.7642 13.0282 13.8842 12.7029C13.9871 12.4384 14.1092 12.0416 14.1426 11.31C14.1787 10.5191 14.1862 10.2818 14.1862 8.2793C14.1862 6.2768 14.1787 6.03952 14.1426 5.24861C14.1092 4.51702 13.9871 4.12021 13.8842 3.85566C13.7478 3.50589 13.5862 3.25566 13.3237 2.99316C13.0816 2.74435 12.7869 2.55285 12.4612 2.43271C12.1967 2.32975 11.7999 2.20771 11.0683 2.1743ZM7.07964 10.5913C7.61464 10.814 8.21036 10.8441 8.76505 10.6764C9.31974 10.5087 9.799 10.1536 10.121 9.67174C10.4429 9.18991 10.5876 8.61125 10.5304 8.0346C10.4731 7.45794 10.2174 6.91905 9.80692 6.50998C9.54526 6.24849 9.22888 6.04826 8.88055 5.92372C8.53223 5.79917 8.16062 5.75341 7.79248 5.78972C7.42434 5.82603 7.06884 5.94351 6.75155 6.1337C6.43427 6.3239 6.16311 6.58208 5.95758 6.88965C5.75205 7.19722 5.61727 7.54654 5.56295 7.91245C5.50863 8.27836 5.53611 8.65177 5.64342 9.00578C5.75073 9.3598 5.9352 9.68562 6.18354 9.95979C6.43189 10.234 6.73793 10.4496 7.07964 10.5913ZM5.31169 5.55339C5.66966 5.19542 6.09463 4.91146 6.56235 4.71773C7.03006 4.52399 7.53135 4.42428 8.0376 4.42428C8.54385 4.42428 9.04514 4.52399 9.51285 4.71772C9.98056 4.91146 10.4055 5.19542 10.7635 5.55339C11.1215 5.91136 11.4054 6.33633 11.5992 6.80405C11.7929 7.27176 11.8926 7.77305 11.8926 8.2793C11.8926 8.78555 11.7929 9.28684 11.5992 9.75455C11.4054 10.2223 11.1215 10.6472 10.7635 11.0052C10.0406 11.7282 9.06001 12.1343 8.0376 12.1343C7.01518 12.1343 6.03464 11.7282 5.31169 11.0052C4.58873 10.2823 4.18258 9.30171 4.18258 8.2793C4.18258 7.25688 4.58873 6.27634 5.31169 5.55339ZM12.7476 4.99839C12.8363 4.91471 12.9073 4.81408 12.9564 4.70246C13.0056 4.59084 13.0318 4.4705 13.0336 4.34857C13.0353 4.22663 13.0126 4.10558 12.9668 3.99258C12.9209 3.87957 12.8529 3.77692 12.7667 3.69069C12.6804 3.60446 12.5778 3.5364 12.4648 3.49056C12.3518 3.44471 12.2307 3.42201 12.1088 3.42379C11.9868 3.42556 11.8665 3.45179 11.7549 3.50091C11.6433 3.55003 11.5426 3.62104 11.459 3.70975C11.2962 3.88227 11.2071 4.11143 11.2106 4.34857C11.214 4.58571 11.3098 4.81217 11.4775 4.97987C11.6452 5.14757 11.8716 5.24332 12.1088 5.24677C12.3459 5.25023 12.5751 5.16113 12.7476 4.99839Z" fill="white"/>
                      </svg>
                    </div>
                    <div className="icon w-8 h-8 flex items-center justify-center rounded-full bg-[#007CFF]">
                      <svg width="16" height="11" className="w-4 h-4" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M13.2361 1.60883C12.2634 1.21843 11.2371 0.93979 10.1827 0.779866C10.1731 0.778459 10.1633 0.779675 10.1546 0.783345C10.1458 0.787016 10.1386 0.792962 10.1339 0.800365C10.0017 1.00535 9.85547 1.27347 9.75328 1.48338C8.61668 1.33251 7.46055 1.33251 6.32395 1.48338C6.20996 1.24954 6.081 1.02151 5.9377 0.800365C5.93289 0.793043 5.92566 0.787165 5.91696 0.783507C5.90826 0.779848 5.89849 0.778579 5.88895 0.779866C4.83427 0.938935 3.80772 1.21771 2.83554 1.60883C2.82723 1.6116 2.82027 1.61682 2.81586 1.62358C0.871503 4.16458 0.338071 6.64326 0.59963 9.09078C0.600568 9.10226 0.609005 9.11374 0.619318 9.12112C1.75155 9.85465 3.01797 10.4147 4.36459 10.7774C4.3741 10.78 4.38432 10.7799 4.39376 10.7771C4.4032 10.7743 4.41137 10.769 4.41709 10.7618C4.70584 10.4174 4.96271 10.0542 5.18396 9.67212C5.18857 9.66425 5.19015 9.65529 5.18846 9.64657C5.18677 9.63785 5.1819 9.62984 5.17458 9.62374C5.16974 9.61974 5.16399 9.61667 5.15771 9.61472C4.7538 9.47896 4.36262 9.31584 3.98772 9.12686C3.97725 9.12167 3.96946 9.11315 3.96597 9.10308C3.96248 9.093 3.96355 9.08214 3.96897 9.07274C3.97216 9.06664 3.97698 9.06129 3.98303 9.05716C4.06178 9.00551 4.14053 8.95139 4.21553 8.89727C4.22216 8.89262 4.2301 8.88962 4.23853 8.88861C4.24695 8.8876 4.25553 8.88861 4.26334 8.89153C6.71863 9.87218 9.37641 9.87218 11.8017 8.89153C11.8098 8.88847 11.8187 8.88738 11.8275 8.88839C11.8362 8.8894 11.8445 8.89247 11.8514 8.89727C11.9264 8.95139 12.0051 9.00551 12.0839 9.05716C12.0903 9.06124 12.0954 9.06664 12.0988 9.07288C12.1022 9.07911 12.1038 9.08599 12.1034 9.09289C12.1031 9.0998 12.1007 9.10651 12.0967 9.11244C12.0926 9.11837 12.0869 9.12332 12.0801 9.12686C11.7061 9.31757 11.3144 9.48049 10.9092 9.6139C10.9027 9.61595 10.8969 9.61921 10.892 9.62346C10.8872 9.62771 10.8834 9.63285 10.8811 9.6385C10.8789 9.64398 10.878 9.64978 10.8785 9.65556C10.879 9.66134 10.8808 9.66698 10.8839 9.67212C11.1089 10.0534 11.3667 10.4174 11.6498 10.7618C11.6555 10.769 11.6637 10.7743 11.6732 10.7771C11.6826 10.7799 11.6928 10.78 11.7023 10.7774C13.0512 10.4158 14.3197 9.8557 15.4532 9.12112C15.4589 9.11768 15.4636 9.11317 15.467 9.10792C15.4704 9.10266 15.4724 9.09681 15.4729 9.09078C15.786 6.26117 14.9489 3.80299 13.2548 1.6244C13.2531 1.62081 13.2506 1.61756 13.2473 1.61488C13.2441 1.61219 13.2403 1.61013 13.2361 1.60883ZM5.55052 7.60013C4.81084 7.60013 4.2024 7.00649 4.2024 6.27839C4.2024 5.54946 4.79959 4.95582 5.55052 4.95582C6.30707 4.95582 6.90988 5.55438 6.89863 6.27839C6.89863 7.00649 6.30145 7.60013 5.55052 7.60013ZM10.5342 7.60013C9.79547 7.60013 9.1861 7.00649 9.1861 6.27839C9.1861 5.54946 9.78328 4.95582 10.5342 4.95582C11.2908 4.95582 11.8945 5.55438 11.8823 6.27839C11.8823 7.00649 11.2908 7.60013 10.5342 7.60013Z" fill="white"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-[calc(50%-1rem)]">
                <form action="" className="flex flex-col gap-[3rem]">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="m-0 text-[#164997] dark:text-[#fff] font-base font-bold">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      placeholder="Enter your name.."
                      className="border-b border-[#8D8D8D] placeholder:text-[#8D8D8D] text-[#121212] dark:text-[#FFFFFF] font-normal focus:outline-none outline-none bg-transparent py-2"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="m-0 text-[#164997] dark:text-[#fff] font-base font-bold">Email</label>
                    <input
                      type="email"
                      id="email"
                      placeholder="Enter your Email ID.."
                      className="border-b border-[#8D8D8D] placeholder:text-[#8D8D8D] text-[#121212] dark:text-[#FFFFFF] font-normal focus:outline-none outline-none bg-transparent py-2"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="m-0 text-[#164997] dark:text-[#fff] font-base font-bold">Message</label>
                    <input
                      type="text"
                      id="message"
                      placeholder="Write your message.."
                      className="border-b border-[#8D8D8D] placeholder:text-[#8D8D8D] text-[#121212] dark:text-[#FFFFFF] font-normal focus:outline-none outline-none bg-transparent py-2"
                    />
                  </div>
                  <button className="px-6 py-2 bg-[#164997] text-[#fff] font-medium text-base min-h-[2.75rem] rounded-lg w-fit">Submit</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </>
  );
}

export default LandingPage;
