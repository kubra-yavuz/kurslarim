import React, { useState } from 'react';
import { Button, Image, Modal, StyleSheet, TextInput, View } from 'react-native';

interface CourseInputProps {
    visible: boolean;
    onAddCourse: (courseText: string) => void;
    onCancel: () => void;

}


const CourseInput: React.FC<CourseInputProps> = ({ visible, onAddCourse, onCancel }) => {

    const [enteredCourseText, setEnteredCourseText] = useState('')

    const courseInputHandler = (enteredText: string) => {
        setEnteredCourseText(enteredText);   // sadece güncelle
    };

    const addCourseHandler = () => {
        onAddCourse(enteredCourseText);
        setEnteredCourseText('');            // temizleme burada
    };

    const onCancelPress = () => {
        setEnteredCourseText('');            // istersen iptalde de temizle
        onCancel();
    };
    return (
        <Modal animationType="slide" visible={visible}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'gray', padding: 16 }}>
                <Image
                    source={require('../../assets/images/cblogo.png')}
                    style={{ width: 150, height: 150, borderRadius: 20, margin: 20 }} />

                <TextInput
                    placeholder='Yeni Kurs Ekle!'
                    style={{ borderWidth: 1, width: '100%', padding: 10, borderRadius: 10, backgroundColor: 'pink', borderColor: 'pink' }}
                    value={enteredCourseText}
                    onChangeText={courseInputHandler}
                />
                <View
                    style={{ flexDirection: 'row', marginTop: 15, justifyContent: 'space-around', width: '60%' }}>

                    <View
                        style={{ marginHorizontal: 8, width: 100 }}>
                        <Button title='İptal Et' color='red' onPress={onCancelPress} />
                    </View>
                    <View>
                        <Button title='Ekle' color='blue' onPress={addCourseHandler} />
                    </View>

                </View>
            </View >
        </Modal >
    )
}

export default CourseInput

const styles = StyleSheet.create({

})