import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

 function App() {
  return (     
    <View style={{ backgroundColor: 'blue', height: "100%", width: "100%" }}>

      <View style={{ backgroundColor: 'orange', height: "20%", width: "100%"}}>
          <Text>COMPONENTE VIEW</Text>
          <Text>Talissa Ebsen Teixeira</Text>
          <Text>01/03/2005</Text>
      </View>     

      <View style={{ backgroundColor: 'yellow', height: "70%", width: "100px" }}>
          <Text>COMPONENTE VIEW</Text>
          <Text>Talissa Ebsen Teixeira</Text>
          <Text>01/03/2005</Text>
      </View>
 

      <View style={{ backgroundColor: 'red', height: "10%", width: "200px" }}>
          <Text>COMPONENTE VIEW</Text>
          <Text>Aula 2</Text>
          <Text>27/02/2026</Text>
     </View>

    </View>
  );
}
export default App;
