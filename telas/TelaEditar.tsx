import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

import { useNavigation, useRoute } from '@react-navigation/native';

import api from '../componentes/Api';

export default function TelaEditar() {

  type ClienteType = { id: number, nome: string, login: string, senha: string };

  const route = useRoute();
  const { cliente } = route.params as { cliente: ClienteType };

  const navigation = useNavigation();

  const [id, setId] = useState(String(cliente?.id ?? ''));
  const [nome, setNome] = useState(String(cliente?.nome ?? ''));
  const [login, setLogin] = useState(String(cliente?.login ?? ''));
  const [senha, setSenha] = useState(String(cliente?.senha ?? ''));

  return (
    <>
      <View style={styles.container}>
        <Text style={styles.titulo}>Editar Cadastro do Cliente</Text>

        <View style={styles.bloco}>

          <TextInput
            style={[styles.input, { backgroundColor: "#E8ECF4" }]}
            placeholder='ID ...'
            value={id}
            onChangeText={(value) => setId(value)}
            editable={false}
          />

          <TextInput
            style={styles.input}
            placeholder='Digite seu nome ...'
            value={nome}
            onChangeText={(value) => setNome(value)}
          />

          <TextInput
            style={styles.input}
            placeholder='Digite seu login ...'
            value={login}
            onChangeText={(value) => setLogin(value)}
          />

          <TextInput
            style={styles.input}
            placeholder='Digite sua senha ...'
            value={senha}
            secureTextEntry
            onChangeText={(value) => setSenha(value)}
          />

          <TouchableOpacity style={styles.btn}>
            <Text
              style={styles.txtBtn}
              onPress={async () => {
                try {
                  const resp = await api.put('clientes', {
                    id: id,
                    nome: nome,
                    login: login,
                    senha: senha
                  });

                  alert(JSON.stringify(resp.data.message));
                  navigation.navigate('ListarClientes' as never);
                } catch {
                  alert("Deu erro!");
                }
              }}
            >
              Salvar Alterações
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2A3A5E',
    marginBottom: 25,
  },

  bloco: {
    width: '90%',
  },

  input: {
    backgroundColor: '#fff',
    width: '100%',
    paddingVertical: 14,
    paddingHorizontal: 12,
    fontSize: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C9D3EE',
    marginBottom: 15,
    elevation: 2,
  },

  btn: {
    backgroundColor: "#6691D6",
    width: '100%',
    padding: 16,
    marginTop: 20,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },

  txtBtn: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
  }
});
