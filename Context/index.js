import React, { createContext, useContext, useEffect, useState } from "react";
import { ethers } from "ethers";

import {CheckIfWalletConnected,connectWallet,connectingWithContract} from "../Utils/apiFeature";

const StateContext = createContext();

export const StateContextProvider = ({ children }) => {
  const DAPP_NAME = "GPT_MEMBERSHIP";

  const [address, setAddress] = useState("");
  const [contractMemberShip,setContractMemberShip] = useState([]);
  const [free,setFree] = useState();
  const [userMembership,setUserMembership] = useState({});

  const fetchData = async () => {
    try {

      const freeTrail = localStorage.getItem("freeTrail");
      const FREE_TRAIL = JSON.parse(freeTrail);
      setFree(FREE_TRAIL);

      const contract = await connectingWithContract();
      const connectAccount = await connectWallet();
      setAddress(connectAccount);

      const oneMonth = await contract.getMemberships(1);
      const sixMonth = await contract.getMemberships(2);
      const oneYear = await contract.getMemberships(3);

      contractMemberShip = [
        {
          membership_name: oneMonth?.name,
          membership_date: oneMonth?.date,
          membership_id: oneMonth?.id.toNumber(),
          membership_cost: ethers.utils.formatUnits(oneMonth?.cost.toString(), "ether"),
        },
        {
          membership_name: sixMonth?.name,
          membership_date: sixMonth?.date,
          membership_id: sixMonth?.id.toNumber(),
          membership_cost: ethers.utils.formatUnits(sixMonth?.cost.toString(), "ether"),
        },
        {
          membership_name: oneYear?.name,
          membership_date: oneYear?.date,
          membership_id: oneYear?.id.toNumber(),
          membership_cost: ethers.utils.formatUnits(oneYear?.cost.toString(), "ether"),
        },
      ];

      // console.log(contractMemberShip);

      setContractMemberShip(contractMemberShip);

      const userMembership = await contract.getUserMembership(connectAccount);

      userMembership = {
        addressUser : userMembership.addressUser.toLowerCase(),
        expireDate : userMembership.expireDate,
        cost : ethers.utils.formatUnits( userMembership.cost.toString(),"ether"),
        membershipId : userMembership.membershipId.toNumber(),
        id : userMembership.id.toNumber(),
      }

      // console.log(userMembership);

      setUserMembership(userMembership);

      const proNumber = JSON.stringify(userMembership)
      localStorage.setItem("UserDetail", proNumber);

    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
      fetchData();
  }, []);


  const listMembership = async () => {
    const amount = 5;
    const MEMBERSHIP_NAME = "One Year";
    const MEMBERSHIP_COST = ethers.utils.parseUnits(amount.toString(), "ether");
    const MEMBERSHIP_DATE = "July 31 2023";
  
    const contract = await connectingWithContract();
    
    const tx = await contract.list(MEMBERSHIP_NAME, MEMBERSHIP_COST, MEMBERSHIP_DATE);
    console.log("Transaction sent. Hash:", tx.hash);
  
    const receipt = await tx.wait();
    console.log("Transaction mined. Block number:", receipt.blockNumber);
    console.log("Receipt:", receipt);
  };
  
  const buyMembership = async (membership_id) => {
    const contract = await connectingWithContract();
    const connectAccount = await connectWallet();
    setAddress(connectAccount)

    try {
      if(membership_id == 1){
        const today = Date.now() + 2678400000;
        let date = new Date(today);
        const expireDate = date.toLocaleDateString("en-US");
        const money = ethers.utils.parseEther("1");

        const mintTransaction = await contract.mint(
          membership_id,
          connectAccount,
          expireDate.toString(),
          {
            value: money.toString()
          }
        );

        await mintTransaction.wait();
        const freeTrail = JSON.stringify("Pro Member");
        localStorage.setItem("freeTrail", freeTrail);
        console.log("Taken membership:", mintTransaction);
        window.location.reload();
      } else if (membership_id == 2) {
        const today = Date.now() + 2678400000 * 6;
        let date = new Date(today);
        const expireDate = date.toLocaleDateString("en-US");
        const money = ethers.utils.parseEther("3");

        const mintTransaction = await contract.mint(
          membership_id,
          connectAccount,
          expireDate.toString(),
          {
            value: money.toString()
          }
        );

        await mintTransaction.wait();
        const freeTrail = JSON.stringify("Pro Member");
        localStorage.setItem("freeTrail", freeTrail);
        console.log("Taken membership:", mintTransaction);
        window.location.reload();
      }else {
        const today = Date.now() + 2678400000 * 12;
        let date = new Date(today);
        const expireDate = date.toLocaleDateString("en-US");
        const money = ethers.utils.parseEther("5");

        const mintTransaction = await contract.mint(
          membership_id,
          connectAccount,
          expireDate.toString(),
          {
            value: money.toString()
          }
        );

        await mintTransaction.wait();
        const freeTrail = JSON.stringify("Pro Member");
        localStorage.setItem("freeTrail", freeTrail);
        console.log("Taken membership:", mintTransaction);
        window.location.reload();
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <StateContext.Provider value={{ DAPP_NAME,listMembership,buyMembership,free,address,contractMemberShip,userMembership }}>
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = () => useContext(StateContext);
