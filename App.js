import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Dashboard from './Dashboard';

export default function App() {
  return (
    // <View style = {{flexDirection: 'row', justifyContent: "space-evenly", alignItems: 'center'}}>
    //   <View style ={{
    //     width: 50,
    //     height: 50,
    //     backgroundColor: 'red',
    //     flex: 1
    //   }}
    //   >
    //     <Text style = {{color: "white"}}>Column 1</Text>
    //   </View>

    //   <View style ={{
    //     width: 50,
    //     height: 50,
    //     backgroundColor: 'blue',
    //     flex: 1
    //   }}>
    //      <Text style = {{color: "white"}}>Column 2</Text>
    //   </View>
    // </View>

    <Dashboard/>
  );
}


