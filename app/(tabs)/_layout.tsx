import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
export default function TabLayout (){
    return(
        <Tabs>
        <Tabs.Screen name="index" options={{title:"Home", tabBarIcon:({focused,color})=>(<Ionicons name={focused?"home-sharp":"home-outline"}/>)}}/>

    </Tabs>
    )
 
}