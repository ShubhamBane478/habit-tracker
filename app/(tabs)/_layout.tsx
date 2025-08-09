import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import { Tabs } from "expo-router";

export default function TabLayout() {
  return <Tabs screenOptions={{tabBarActiveTintColor:"coral"}} >
    <Tabs.Screen name="index" options={{title : "Home" , tabBarIcon: ({color , focused})=> {
      return focused ? (<FontAwesome name="home" size={24} color={color} /> ) : (<Ionicons name="home-outline" size={24} color="black" />)
    }
    }}/>
    <Tabs.Screen name="login" options={{title : "Login", tabBarIcon: ({color , focused})=> {
      return focused ? (<MaterialCommunityIcons name="login" size={24} color={color} />) : (<SimpleLineIcons name="login" size={24} color="black" />)
    }
    }}/>
  </Tabs>;
}
