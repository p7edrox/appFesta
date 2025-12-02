import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Gerenciador de Festa</Text>

      <View style={styles.bloco}>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('ListarClientes' as never)}
        >
          <Text style={styles.txtBtn}>Clientes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn}>
          <Text style={styles.txtBtn}>Usuários</Text>
        </TouchableOpacity>

      </View>
    </View>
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
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2A3A5E',
    marginBottom: 30,
  },

  bloco: {
    width: '100%',
    alignItems: 'center',
  },

  btn: {
    backgroundColor: "#719EE7",
    width: '80%',
    paddingVertical: 18,
    marginVertical: 12,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },

  txtBtn: {
    textAlign: 'center',
    fontSize: 20,
    color: '#fff',
    fontWeight: '600',
  },
});
