import { useState, useEffect } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import Cliente from '../componentes/Cliente';
import api from '../componentes/Api';

type ClienteType = { id: number; nome: string; login: string; senha: string; };

type RootStackParamList = {
  Home: undefined;
  ListarClientes: undefined;
  TelaCad: undefined;
  TelaEditar: { cliente: ClienteType };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ListarClientes'>;

export default function ListarClientes() {
  const navigation = useNavigation<NavigationProp>();

  const [clientes, setCliente] = useState<ClienteType[]>([]);

  async function buscaClientes() {
    const response = await api.get('clientes');
    setCliente(response.data);
  }

  useEffect(() => {
    buscaClientes();
  }, []);

  async function excluir(id: number) {
    try {
      const r = await api.delete(`clientes/${id}`);
      Alert.alert("Excluir", `${JSON.stringify(r.data)}`);
      await buscaClientes();
    } catch (e: any) {
      Alert.alert("Erro ao excluir", e?.message ?? "Erro desconhecido");
    }
  }

  function editar(item: ClienteType) {
    navigation.navigate('TelaEditar', { cliente: item });
  }

  return (
    <>
      <View style={styles.bloco}>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('TelaCad')}>
          <Text style={styles.txtBtn}>Cadastrar Novo Cliente</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bloco}>
        <Text style={styles.titulo}>Lista de Clientes</Text>

        <FlatList
          data={clientes}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <Cliente
              nome={item.nome}
              login={item.login}
              senha={item.senha}
              id={item.id}
              onExcluir={() => excluir(item.id)}
              onEditar={() => editar(item)}
            />
          )}
          style={styles.lista}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
    color: '#2A3A5E',
  },

  btn: {
    backgroundColor: '#719EE7',
    marginHorizontal: '10%',
    marginTop: 20,
    paddingVertical: 16,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 3,
  },

  txtBtn: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },

  bloco: {
    width: '100%',
    marginBottom: 10,
  },

  lista: {
    width: '88%',
    height: '70%',
    alignSelf: 'center',
    backgroundColor: '#F4F6FA',
    borderRadius: 10,
    paddingTop: 10,
  },
});
