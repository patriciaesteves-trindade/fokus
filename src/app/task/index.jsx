import { StyleSheet, Text, View } from "react-native";
import { TaskItem } from "../../components/TaskItem";

export default function Task(){
    return(
        <View style={styles.container}>
            <View style={styles.wrapper}>
                <Text style={styles.text}>
                    Lista de Tarefas:
                </Text>
                <View style={styles.inner}>
                    <TaskItem
                        completed
                        text={'Estudar React'}
                    />
                    <TaskItem
                        text={'Estudar React Native'}
                    />
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: '#021123',
        alignItems: 'center',
      
    },
    wrapper:{
        width: '90%',
        gap: 40
    },
    text:{
        textAlign: 'center',
        color: '#fff',
        fontSize: 26,
        fontWeight: 'bold'
    },
    inner:{
        gap: 8
    }
})