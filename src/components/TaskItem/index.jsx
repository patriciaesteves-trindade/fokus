import { Pressable, StyleSheet, Text, View } from "react-native";
import { IconCheck, IconPencil, IconTrash } from "../Icons";

export function TaskItem({ 
            text, 
            completed,
            onToogleCompleted,
            onPressEdit,
            onPressDelete
        }){
    
    const cardStyles = [styles.card];
    if (completed){
        cardStyles.push(styles.cardCompleted);
    }

    return(
        <View style={cardStyles}>
            <Pressable onPress={onToogleCompleted}>
                <IconCheck checked={completed}/>
            </Pressable>
            <Text style={styles.text}>
                {text}
            </Text>
            <Pressable onPress={onPressEdit}>
                <IconPencil />
            </Pressable>
            <Pressable onPress={onPressDelete}>
                <IconTrash />
            </Pressable>

        </View>
    )
}

const styles = StyleSheet.create({
    card:{
        flexDirection: 'row',
        backgroundColor: '#98a0a8',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
        paddingVertical: 18,
        borderRadius: 8,
        gap: 8
    },
    cardCompleted:{
        backgroundColor: '#0f725c'
    },
    text:{
        flex: 1,
        color: '#021123',
        fontSize: 18,
        fontWeight: 'bold'
    }
})