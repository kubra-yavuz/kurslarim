import React, { useState } from 'react';
import { Button, FlatList, StatusBar, Text, View } from 'react-native';
import CourseInput from '../components/CourseInput';

type Course = {
  text: string;
  id: string;
}

const Index = () => {
  const [modalIsVisible, setModalIsVisible] = useState<boolean>(false)
  const [courses, setCourses] = useState<Course[]>([])

  const startModal = () => {
    setModalIsVisible(true)
  }
  const endModal = () => {
    setModalIsVisible(false)
  }
  const addCourse = (courseTitle: string) => {
    setCourses((currentCourses) => [
      ...currentCourses,
      { text: courseTitle, id: Math.random().toString() }
    ])
    endModal()

  }


  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <View style={{ flex: 1, paddingTop: 50, paddingHorizontal: 20, backgroundColor: '#fff' }}>
        <Button
          title='Kurs Ekle'
          color='red'
          onPress={startModal} />
        <CourseInput
          visible={modalIsVisible}
          onAddCourse={addCourse}
          onCancel={endModal} />
        <View>
          <FlatList
            data={courses}
            renderItem={({ item }) => (
              <View style={{ borderWidth: 1, borderColor: 'gray', padding: 8, marginVertical: 8, borderRadius: 6, backgroundColor: 'gray' }}>
                <Text style={{ color: 'white', fontSize: 16 }}>
                  {item.text}
                </Text>
              </View>
            )}
            keyExtractor={(item) => item.id} // id'yi key olarak kullan
          />
        </View>
      </View>
    </View>
  )
}

export default Index