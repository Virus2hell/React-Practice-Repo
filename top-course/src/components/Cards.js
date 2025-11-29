import Card from "./Card";
import React, { useState } from 'react'

const Cards = (props) => {
    // console.log(props.category);
    // console.log(props.courses);

    let category = props.category;
    let courses = props.courses;
    const [likedCourses, setLikedCourses] = useState([]);
    // //It Returns list of all courses received from the api Response

    // const getCourses = () => {
    //     Object.values(props.courses).forEach((courseCategory) => {
    //         courseCategory.forEach((course) => {
    //             allCourse.push(course);
    //         });
    //     });
    //     return allCourse;
    // };

    function getCourses() {
        if(category === "All") {
            let allCourses = [];
            Object.values(courses).forEach(array => {
                array.forEach(courseData => {
                    allCourses.push(courseData);
                })
            })
            return allCourses;
        }
        else {
            return courses[category] ;
        }
    }

    //console.log(allCourses);
    return (
        <div className="flex flex-wrap justify-center gap-4 mb-4">
            {
                getCourses().map((course) => {
                    return <Card key={course.id}
                    course={course}
                    likedCourses={likedCourses}
                    setLikedCourses={setLikedCourses} />;
                })
            }
        </div>
    );
};

export default Cards;
