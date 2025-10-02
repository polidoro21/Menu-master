import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";

//criando o Drawer Navigator
const Drawer = createDrawerNavigator();

//importando as telas da pasta Telas
import TelaInicio from "./telas/TelaInicio";
import TelaSobre from "./telas/TelaSobre";
import TelaContatos from "./telas/TelaContatos";

function App () {
    return(
      <NavigationContainer>
        <Drawer.Navigator initialRouteName="Inicio">
          <Drawer.Screen name="Inicio" component={TelaInicio} />
          <Drawer.Screen name="Sobre" component={TelaSobre} />
          <Drawer.Screen name="Contatos" component={TelaContatos} />
        </Drawer.Navigator>
      </NavigationContainer>
    )
}

export default App;