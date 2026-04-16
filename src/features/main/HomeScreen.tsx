import { useRouter } from "expo-router";
import React from 'react';
import { Dimensions, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

export const HomeScreen = () => {
  const router = useRouter();
 
return (

<View>
  
<Text>Home Screen</Text>



<div className="flex flex-col px-2 py-2">

  <Text className="text-secondary font-bold text-3xl ">Teste Tailwind</Text>
  <Text className="text-primary font-medium text-3xl ">Teste Tailwind</Text>

</div>


</View>

  




)}