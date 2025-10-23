import { Pressable, StyleSheet, Text } from "react-native";

export const FokusButton = ({ onPress, title, icon, outline}) => {
  return (
    <Pressable 
      style={[styles.button, outline && styles.outlineButton]}
      onPress={onPress}
    >
      {icon}
      <Text style={[styles.buttonText, outline && styles.outlineButtonText]}>
        {title}
      </Text>
    </Pressable>
  );
};

const styles =StyleSheet.create({
    button: {
        backgroundColor: '#b872ff',
        borderRadius: 32,
        padding: 8,
        paddingHorizontal: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12
    },
    outlineButton:{
        backgroundColor: 'transparent',
        borderColor: '#b872ff',
        borderWidth: 2
    },
    buttonText:{
        textAlign: 'center',
        color: '#021123',
        fontSize: 18,
        fontWeight: 'bold'
    },
    outlineButtonText:{
      color: '#b872ff'
    }
})