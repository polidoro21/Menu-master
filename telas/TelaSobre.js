import { Text, View, StyleSheet, Image, ScrollView, Button } from 'react-native';

function TelaSobre() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={estilos.biografia}>
                Cursos: Técnico em Desenvolvimento de Sistemas, Graduação em Agronomia (em andamento) e formada em Tec veterinario de porte medio e grande. {"\n"}
                Habilidades: , Desenvolvimento Web, Análise de Dados, Conhecimento em Agricultura e Meio Ambiente {"\n"}
                Experiências: Estágio em empresa de tecnologia, Participação em projetos acadêmicos relacionados à agricultura sustentável, Trabalho voluntário em ONG ambiental
            </Text>
        </View>
    );
}

const estilos = StyleSheet.create({
    cabecalho: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        width: '100%',
        backgroundColor: '#ADD8E6',
        padding: 10,
        marginBottom: 10,
    },
    nome: {
        color: 'black',
        fontSize: 25,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    biografia: {    
        fontSize: 24,
        padding: 10,
    }
});

export default TelaSobre;