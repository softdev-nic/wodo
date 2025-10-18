import {View,Text,StyleSheet} from "react-native"
import { Pressable } from "react-native"

type prop = {
    title:string,
    Onpress : ()=>void
}
export default function Buttons ({title,Onpress}:prop){
    return(
        <Pressable onPress={Onpress}  style={Styles.Container}>
        <Text>{title}</Text>
    </Pressable>
    )
    
}
const Styles = StyleSheet.create({
    Container:{
        height:50,
        width:60,
        backgroundColor:"#fff",
        color:"white",
        borderRadius:5,
        justifyContent:"center",
        alignItems:"center",
        position:"relative"
    }
})