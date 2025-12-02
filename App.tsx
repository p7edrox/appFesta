import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './telas/Home';
import TelaCadastro from './telas/TelaCadastro';
import TelaEditar from './telas/TelaEditar';
import ListaClientes from './telas/ListaClientes';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="ListarClientes" component={ListaClientes} />
        <Stack.Screen name="TelaCad" component={TelaCadastro} />
        <Stack.Screen name="TelaEditar" component={TelaEditar} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}



