import { Text, View ,Image,Pressable, Switch} from "react-native";
import { use, useEffect, useState } from "react";

export default function Index() {
  const[passward,setPassword]=useState("");
  const [length, setLength] = useState('8');
  const[useNumber,setUseNumber]=useState(false);
  const[useChar,setUseChar]=useState(false);
  const[useUpperCase,setUseUpperCase]=useState(false);



  const generate=()=>{
    const passLength=Number(length);
    let tempPassword="";
    let char='abcdefghijklmnopqrstuvwxyz';

    if(useNumber){
      char+='0123456789';
    }
    if(useChar){
      char+='!@#$%^&*()_+'; 
    }
    if(useUpperCase){
      char+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    }

    for (let i=0;i<passLength;i++){
      const random=Math.floor(Math.random()*char.length);
      tempPassword+=char[random];
    }
    setPassword(tempPassword);  
  }


  useEffect(()=>{
    generate();//iska matlab hai ki jab bhi length, useNumber, useChar, ya useUpperCase me koi bhi change hoga to generate function call hoga aur naya password generate hoga.
  },[length,useNumber,useChar,useUpperCase]);//ye dependency array hai jo useEffect ko batata hai ki kab useEffect ko run karna hai. Jab bhi inme se koi bhi value change hogi to useEffect run hoga aur generate function call hoga.



  return (
    <View>
    <Text>Passaward Maker</Text>
    <Text>{passward}</Text>
    </View>
     
  );
}
