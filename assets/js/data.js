/**
 * Data Service
 * Handles data initialization and interaction with localStorage.
 * Acts as the "Source of Truth" for the application.
 */
(function() {
    'use strict';

    const STORAGE_KEY = 'uep_it_data';
    const SUBJECTS_KEY = 'uep_it_subjects';
    const CLASSES_KEY = 'uep_it_classes';
    const DATA_VERSION_KEY = 'uep_it_data_version';
    const DATA_VERSION = '1.2'; // Increment this to force re-seeding

    // Placeholder for migrated data (Task 2 will populate this)
    const _seedData = [
        {
            "id": "abuke-mar-riel",
            "corCode": "B.PTL1",
            "name": "Abuke, Mar Riel",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Abuke, Mar Riel.png",
            "contact": { "email": "marrielabuke@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "CC104a", "classId": "0011910", "time": "Mon 1:00 -- 4:00" },
                { "subjectCode": "CC104a", "classId": "0011910", "time": "TueThurs 1:00 -- 2:00" },
                { "subjectCode": "CC104b", "classId": "0011911", "time": "Wed 1:00 -- 4:00" },
                { "subjectCode": "CC104b", "classId": "0011911", "time": "TueThurs 2:00 -- 3:00" },
                { "subjectCode": "CC104c", "classId": "0011912", "time": "Mon 7:00 -- 10:00" },
                { "subjectCode": "CC104c", "classId": "0011912", "time": "TueThurs 7:00 -- 8:00" }
            ]
        },
        {
            "id": "acebuche-nikka",
            "corCode": "B.PTL3",
            "name": "Acebuche, Nikka",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Acebuche, Nikka.png",
            "contact": { "email": "nikkaacebuche@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "HCI102a", "classId": "0012080", "time": "Fri 7:00 -- 10:00 MonWed 7:00 -- 8:00" },
                { "subjectCode": "HCI102b", "classId": "0012081", "time": "Fri 7:00 -- 10:00 MonWed 7:00 -- 8:00" },
                { "subjectCode": "HCI102c", "classId": "0012082", "time": "Fri 7:00 -- 10:00 MonWed 7:00 -- 8:00" },
                { "subjectCode": "HCI102d", "classId": "0012083", "time": "Fri 7:00 -- 10:00 MonWed 7:00 -- 8:00" },
                { "subjectCode": "HCI102e", "classId": "0012084", "time": "Fri 7:00 -- 10:00 MonWed 7:00 -- 8:00" }
            ]
        },
        {
            "id": "alig-kristel-jean",
            "corCode": "B.PTL7",
            "name": "Alig, Kristel Jean",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Alig, Kristel Jean.png",
            "contact": { "email": "kristeljeanalig@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "PT101a", "classId": "0012320", "time": "Wednesday 1:00 - 4:00 TueThurs 2:00 - 3:00" },
                { "subjectCode": "PT101b", "classId": "0012321", "time": "Monday 1:00 - 4:00 TueThurs 1:00 - 2:00" },
                { "subjectCode": "PT101c", "classId": "0012322", "time": "Monday 7:00 - 10:00 TueThurs 7:00 - 8:00" },
                { "subjectCode": "PT101d", "classId": "0012323", "time": "Monday 7:00 - 10:00 TueThurs 7:00 - 8:00" },
                { "subjectCode": "PT101e", "classId": "0012324", "time": "Monday 4:00 - 7:00 TueThurs 9:00 - 10:00" }
            ]
        },
        {
            "id": "benesisto-rogelio",
            "corCode": "R. BENESISTO",
            "name": "Benesisto, Rogelio",
            "title": "Regular Faculty/Instructor",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Benesisto, Rogelio.jpg",
            "contact": { "email": "rogeliobenesisto@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "CC101a", "classId": "0011890", "time": "MonWed 9:00 -- 10:00 TueThurs 10:30 -- 11:30" },
                { "subjectCode": "CC101b", "classId": "0011891", "time": "MonWed 10:00 -- 11:00 TueThurs 8:30 -- 10:00" },
                { "subjectCode": "CC101c", "classId": "0011892", "time": "MonWed 1:00 -- 2:00 TueThurs 2:30 -- 4:00" },
                { "subjectCode": "CC101d", "classId": "0011893", "time": "MonWed 2:00 -- 3:00 TueThurs 2:30 -- 4:00" }
            ]
        },
        {
            "id": "cerbito-rhea",
            "corCode": "R. CERBITO",
            "name": "Cerbito, Rhea",
            "title": "Student Services Coordinator",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Cerbito, Rhea.jpg",
            "contact": { "email": "rheacerbito@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "SA101A", "classId": "0012330", "time": "MonWed 9:00 -- 10:00 Tuesday 7:00 -- 10:00" },
                { "subjectCode": "SA101B", "classId": "0012331", "time": "MonWed 10:00 -- 11:00 Tuesday 1:00 -- 4:00" },
                { "subjectCode": "SA101C", "classId": "0012332", "time": "MonWed 1:00 -- 2:00 Thursday 1:00 -- 4:00" },
                { "subjectCode": "SA101D", "classId": "0012333", "time": "MonWed 2:00 -- 3:00 Thursday 7:00 -- 10:00" }
            ]
        },
        {
            "id": "chan-celeste",
            "corCode": "C. CHAN",
            "name": "Chan, Celeste",
            "title": "ICT Director",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Chan, Celeste.jpg",
            "contact": { "email": "celestechan@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "CAP102A", "classId": "0011860", "time": "MonWed 11:00 -- 12:30" },
                { "subjectCode": "CAP102B", "classId": "0011861", "time": "TueThurs 7:00 -- 8:30" }
            ]
        },
        {
            "id": "ching-jose",
            "corCode": "J. CHING",
            "name": "Ching, Jose",
            "title": "Regular Faculty/Instructor",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Ching, Jose.jpg",
            "contact": { "email": "joseching@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "IT101a", "classId": "0012140", "time": "TueThurs 8:30 -- 10:00" },
                { "subjectCode": "IT101b", "classId": "0012141", "time": "TueThurs 10:00 -- 11:30" },
                { "subjectCode": "IT101c", "classId": "0012142", "time": "TueThurs 1:00 -- 2:30" },
                { "subjectCode": "IT101d", "classId": "0012143", "time": "TueThurs 2:30 -- 4:00" },
                { "subjectCode": "IT101e", "classId": "0012144", "time": "MonWedFri 2:00 -- 3:00" },
                { "subjectCode": "IT101f", "classId": "0012145", "time": "MonWedFri 1:00 -- 2:00" }
            ]
        },
        {
            "id": "custorio-jomei-andrew",
            "corCode": "B.PTL4",
            "name": "Custorio, Jomei Andrew",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "default.png",
            "contact": { "email": "jomeiandrewcustorio@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "IAS102d", "classId": "0012103", "time": "Tuesday 10:00 - 1:00 MonWed 11:00 - 12:00" },
                { "subjectCode": "IPT101a", "classId": "0012120", "time": "Friday 7:00 - 10:00 MonWed 2:00 - 3:00" },
                { "subjectCode": "IPT101b", "classId": "0012121", "time": "Friday 10:00 - 11:00 MonWed 2:00 - 3:00" },
                { "subjectCode": "IPT101c", "classId": "0012122", "time": "Monday 7:00 - 10:00 TueThurs 8:00 - 9:00" },
                { "subjectCode": "IPT101d", "classId": "0012123", "time": "Wednesday 7:00 - 10:00 TueThurs 9:00 - 10:00" }
            ]
        },
        {
            "id": "demeterio-jomar",
            "corCode": "B.PTL8",
            "name": "Demeterio, Jomar",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "default.png",
            "contact": { "email": "jomardemeterio@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "OS101a", "classId": "0012250", "time": "Friday 4:00 - 7:00 TueThurs 9:00 - 10:00" },
                { "subjectCode": "OS101b", "classId": "0012251", "time": "Thursday 7:00 - 10:00 MonWed 4:00 - 5:00" },
                { "subjectCode": "OS101c", "classId": "0012252", "time": "Friday 10:00 - 1:00 MonWed 9:00 - 10:00" },
                { "subjectCode": "OS101d", "classId": "0012253", "time": "Friday 1:00 - 4:00 MonWed 12:00 - 1:00" },
                { "subjectCode": "IAS102d", "classId": "0012012", "time": "Monday 4:00 - 7:00 TueThurs 9:00 - 10:00" }
            ]
        },
        {
            "id": "deronia-merry-jean",
            "corCode": "B.PTL13",
            "name": "Deronia, Merry Jean",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Deronia, Merry Jean.jpg",
            "contact": { "email": "merryjeanderonia@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "PT101f", "classId": "0012325", "time": "Monday 7:00 -- 10:00 TueThurs 9:00 -- 10:00" },
                { "subjectCode": "PT101g", "classId": "0012326", "time": "Wednesday 1:00 -- 4:00 TueThurs 8:00 -- 9:00" },
                { "subjectCode": "GE Elect 2b", "classId": "0051622", "time": "TueThurs 2:30 -- 4:00" },
                { "subjectCode": "GE Elect 1a", "classId": "1740770", "time": "TueThurs 1:00 -- 2:30" },
                { "subjectCode": "GE Elect 1e", "classId": "1032824", "time": "MonWedFri 11:00 -- 12:00" },
                { "subjectCode": "GE Elect 1d", "classId": "1032823", "time": "MonWedFri 10:00 -- 11:00" }
            ]
        },
        {
            "id": "echaluche-tomas-paolo",
            "corCode": "B.PTL2",
            "name": "Echaluche, Tomas Paolo",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "default.png",
            "contact": { "email": "tomaspaoloechaluche@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "WS101a", "classId": "0012390", "time": "Fri 10:00 -- 1:00 MonWed 3:00 -- 4:00" },
                { "subjectCode": "WS101b", "classId": "0012391", "time": "Fri 1:00 -- 4:00 MonWed 2:00 -- 3:00" },
                { "subjectCode": "WS101c", "classId": "0012392", "time": "Fri 10:00 -- 1:00 MonWed 2:00 -- 3:00" },
                { "subjectCode": "WS101d", "classId": "0012393", "time": "Wed 10:00 -- 1:00 TueThu 7:00 -- 8:00" },
                { "subjectCode": "IAS102b", "classId": "0012101", "time": "Wed 4:00 -- 7:00 MonWed 8:00 -- 9:00" }
            ]
        },
        {
            "id": "edralin-ralph-michael",
            "corCode": "B.PTL10",
            "name": "Edralin, Ralph Michael",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Edralin, Ralph Michael.jpg",
            "contact": { "email": "ralphmichaeledralin@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "SIA101a", "classId": "0012350", "time": "Monday 4:00 - 7:00 TueThurs 2:00 - 3:00" },
                { "subjectCode": "SIA101b", "classId": "0012351", "time": "Wednesday 4:00 - 7:00 TueThurs 1:00 - 2:00" },
                { "subjectCode": "SIA101c", "classId": "0012352", "time": "Friday 7:00 - 10:00 MonWed 9:00 - 10:00" },
                { "subjectCode": "SIA101d", "classId": "0012353", "time": "Friday 4:00 - 7:00 MonWed 9:00 - 11:00" }
            ]
        },
        {
            "id": "entico-christy",
            "corCode": "C. ENTICO",
            "name": "Entico, Christy",
            "title": "Regular Faculty/Instructor",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Entico, Christy.jpg",
            "contact": { "email": "christyentico@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "ITP102e", "classId": "0012164", "time": "TueThurs 1:00 -- 2:00" },
                { "subjectCode": "ITP102f", "classId": "0012165", "time": "TueThurs 10:00 -- 11:30" },
                { "subjectCode": "ITP102g", "classId": "0012166", "time": "MonWedFri 9:00 -- 10:00" },
                { "subjectCode": "ITP101g", "classId": "0012146", "time": "MonWedFri 7:00 -- 8:00" },
                { "subjectCode": "ITP101h", "classId": "0012147", "time": "MonWedFri 8:00 -- 9:00" }
            ]
        },
        {
            "id": "entico-danny-gem",
            "corCode": "D. ENTICO",
            "name": "Entico, Danny Gem",
            "title": "Regular Faculty/Instructor",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Entico, Danny Gem.jpg",
            "contact": { "email": "dannygementico@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "Net102a", "classId": "0012220", "time": "TueThurs 11:30 -- 1:00 MonWed 7:00 -- 8:00" },
                { "subjectCode": "Net102b", "classId": "0012221", "time": "TueThurs 7:00 -- 8:30 MonWed 9:00 -- 10:00" },
                { "subjectCode": "Net102c", "classId": "0012222", "time": "Tuesday 4:00 -- 7:00 MonWed 2:00 -- 3:00" },
                { "subjectCode": "Net102d", "classId": "0012223", "time": "Thursday 4:00 -- 7:00 MonWed 1:00 -- 2:00" },
                { "subjectCode": "IAS102c", "classId": "0012100", "time": "Monday 4:00 -- 7:00 TueThurs 9:00 -- 10:00" }
            ]
        },
        {
            "id": "galing-jonathan",
            "corCode": "B.PTL6",
            "name": "Galing, Jonathan",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "default.png",
            "contact": { "email": "jonathangaling@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "CC102e", "classId": "0011894", "time": "MonWed 1:00 -- 2:00 TueThurs 10:00 -- 11:30" },
                { "subjectCode": "CC102f", "classId": "0011895", "time": "MonWed 2:00 -- 3:00 TueThurs 8:30 -- 10:00" },
                { "subjectCode": "CC102g", "classId": "0011896", "time": "MonWed 8:00 -- 9:00 TueThurs 1:00 -- 2:30" },
                { "subjectCode": "CC102h", "classId": "0011897", "time": "MonWed 9:00 -- 10:00 TueThurs 2:30 -- 4:00" },
                { "subjectCode": "ITS101c", "classId": "0011898", "time": "Monday 10:00 -- 11:30 TueThurs 1:00 -- 2:00" }
            ]
        },
        {
            "id": "gatongay-riva",
            "corCode": "R. GATONGAY",
            "name": "Gatongay, Riva",
            "title": "External Services Coordinator",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Gatongay, Riva.jpg",
            "contact": { "email": "rivagatongay@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "CAP1024c", "classId": "0011872", "time": "TueThurs 7:00 -- 8:30" },
                { "subjectCode": "CAP1024d", "classId": "0011873", "time": "TueThurs 8:30 -- 10:00" },
                { "subjectCode": "ITS101a", "classId": "0012170", "time": "TueThurs 10:00 -- 11:00 Monday 10:00 -- 1:00" },
                { "subjectCode": "ITS101b", "classId": "0012171", "time": "TueThurs 9:00 -- 10:00 Monday 10:00 -- 1:00" }
            ]
        },
        {
            "id": "masloc-danilo-isagani",
            "corCode": "D. MASLOC",
            "name": "Masloc, Danilo Isagani",
            "title": "College Department Chairman",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Masloc, Danilo Isagani.png",
            "contact": { "email": "daniloisaganimasloc@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "IM101a", "classId": "0012620", "time": "TueThurs 1:00 -- 2:00 Monday 10:00 -- 1:00" }
            ]
        },
        {
            "id": "naza-mark-niko",
            "corCode": "B.PTL12",
            "name": "Naza, Mark Niko",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Naza, Mark Niko.jpg",
            "contact": { "email": "marknikonaza@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "PF101f", "classId": "0012305", "time": "MonWed 10:00 - 11:00 TueThurs 11:30 - 1:00" },
                { "subjectCode": "PF101g", "classId": "0012306", "time": "Monday 1:00 - 4:00 TueThurs 1:00 - 2:00" },
                { "subjectCode": "ITS101d", "classId": "0012173", "time": "Wednesday 4:00 -- 7:00 TueThurs 11:00 -- 12:00" },
                { "subjectCode": "Math 112a", "classId": "1740810", "time": "Thursday 7:00 -- 10:00 MonWed 8:00 -- 9:00" },
                { "subjectCode": "Math112b", "classId": "1740811", "time": "Monday 4:00 -- 7:00 MonWed 9:00 -- 10:00" }
            ]
        },
        {
            "id": "noora-vince-carlo",
            "corCode": "B.PTL16",
            "name": "Noora, Vince Carlo",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Noora, Vince Carlo.jpg",
            "contact": { "email": "vincecarlonoora@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "CC104d", "classId": "0011913", "time": "Wednesday 7:00 -- 10:00 TueThurs 8:00 -- 9:00" },
                { "subjectCode": "CC104e", "classId": "0011914", "time": "MonWed 12:00 -- 1:00 TueThurs 11:30 -- 1:00" },
                { "subjectCode": "CC104f", "classId": "0011915", "time": "Tuesday 4:00 -- 7:00 MonWed 3:00 -- 4:00" },
                { "subjectCode": "CC104g", "classId": "0011916", "time": "Monday 10:00 -- 1:00 TueThurs 9:00 -- 10:00" },
                { "subjectCode": "GE Elect 1b", "classId": "1032821", "time": "TueThurs 1:00 -- 2:30" }
            ]
        },
        {
            "id": "obieta-antoine-jusherand",
            "corCode": "B.PTL14",
            "name": "Obieta, Antoine Jusherand",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Obieta, Antoine Jusherand.jpg",
            "contact": { "email": "antoinejusherandobieta@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "ES 112eA", "classId": "2460050", "time": "Monday 1:00 -- 4:00" },
                { "subjectCode": "ES 112eA", "classId": "2460050", "time": "Wednesday 1:00 -- 4:00" },
                { "subjectCode": "ES 112eB", "classId": "2460051", "time": "Tuesday 1:00 -- 4:00" },
                { "subjectCode": "ES 112eB", "classId": "2460051", "time": "Thursday 1:00 -- 4:00" },
                { "subjectCode": "ES 112eC", "classId": "2460052", "time": "Tuesday 7:00 -- 10:00" },
                { "subjectCode": "ES 112eC", "classId": "2460052", "time": "Thursday 7:00 -- 10:00" },
                { "subjectCode": "ES112eD", "classId": "2460053", "time": "MonWed 7:00 -- 10:00" },
                { "subjectCode": "ES112eE", "classId": "2460054", "time": "—" }
            ]
        },
        {
            "id": "ortiz-kacie",
            "corCode": "B.PTL9",
            "name": "Ortiz, Kacie",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Ortiz, Kacie.jpg",
            "contact": { "email": "kacieortiz@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "CC101f", "classId": "0011885", "time": "Friday 4:00 - 7:00 TueThurs 10:00 - 11:00" },
                { "subjectCode": "CC101g", "classId": "0011886", "time": "Thursday 4:00 - 7:00 MonWed 10:00 - 11:00" },
                { "subjectCode": "CC101h", "classId": "0011887", "time": "Tuesday 4:00 - 7:00 MonWed 10:00 - 11:00" },
                { "subjectCode": "Computer 1a", "classId": "0591160", "time": "Wednesday 4:00 - 7:00 TueThurs 9:00 - 10:00" },
                { "subjectCode": "Computer 1b", "classId": "0591161", "time": "Monday 4:00 - 7:00 TueThurs 3:00 -4:00" }
            ]
        },
        {
            "id": "resuello-jenny",
            "corCode": "J. RESUELLO",
            "name": "Resuello, Jenny",
            "title": "Regular Faculty/Instructor",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Resuello, Jenny.png",
            "contact": { "email": "jennyresuello@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "PF101a", "classId": "0012300", "time": "MonWed 8:00 - 9:00 TueThu 7:00 - 8:30" },
                { "subjectCode": "PF101b", "classId": "0012301", "time": "MonWed 7:00 - 8:00 TueThu 8:30 - 10:00" },
                { "subjectCode": "PF101c", "classId": "0012302", "time": "MonWed 2:00 - 3:00 TueThu 1:00 - 2:30" },
                { "subjectCode": "PF101d", "classId": "0012303", "time": "MonWed 1:00 - 2:00 TueThu 2:30 - 4:00" },
                { "subjectCode": "PF101e", "classId": "0012304", "time": "MonWed 10:00 - 11:00 TueThu 10:00 - 11:30" }
            ]
        },
        {
            "id": "resuello-maximo",
            "corCode": "M. RESUELLO",
            "name": "Resuello, Maximo",
            "title": "Regular Faculty/Instructor",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "default.png",
            "contact": { "email": "maximoresuello@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "IT102a", "classId": "0012150", "time": "MonWed 9:00 - 10:00 TueThu 8:30 - 10:00" },
                { "subjectCode": "IT102b", "classId": "0012151", "time": "MonWed 8:00 - 9:00 TueThu 10:00 - 11:30" },
                { "subjectCode": "IT102c", "classId": "0012152", "time": "MonWed 1:00 - 2:00 TueThu 1:00 - 2:30" },
                { "subjectCode": "IT102d", "classId": "0012153", "time": "MonWed 2:00 - 3:00 TueThu 2:30 - 4:00" }
            ]
        },
        {
            "id": "sabayo-dinah-grace",
            "corCode": "B.PTL5",
            "name": "Sabayo, Dinah Grace",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "default.png",
            "contact": { "email": "dinahgracesabayo@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "CC101a", "classId": "0011880", "time": "MonWed 7:00 - 10:00 TueThurs 11:30 - 1:00" },
                { "subjectCode": "CC101b", "classId": "0011881", "time": "MonWed 10:00 - 1:00 TueThurs 9:00 - 10:00" },
                { "subjectCode": "CC101c", "classId": "0011882", "time": "MonWed 1:00 - 4:00 TueThurs 2:00 - 3:00" },
                { "subjectCode": "CC101d", "classId": "0011883", "time": "MonWed 4:00 - 7:00 TueThurs 3:00 - 4:00" },
                { "subjectCode": "CC101e", "classId": "0011884", "time": "MonWed 7:00 - 10:00 TueThurs 12:00 - 1:00" }
            ]
        },
        {
            "id": "santos-emmanuel",
            "corCode": "E. SANTOS",
            "name": "Santos, Emmanuel",
            "title": "ICT Staff",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "default.png",
            "contact": { "email": "emmanuelsantos@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "CC106a", "classId": "0011930", "time": "Monday 1:00 - 4:00 TueThu 10:00 - 11:00" },
                { "subjectCode": "CC106b", "classId": "0011931", "time": "MonWed 7:00 - 8:00 Friday 1:00 - 4:00" },
                { "subjectCode": "CC106c", "classId": "0011932", "time": "MonWed 8:00 - 9:00 Friday 4:00 - 7:00" },
                { "subjectCode": "CC106d", "classId": "0011933", "time": "Wednesday 1:00 - 4:00 TueThu 9:00 - 10:00" }
            ]
        },
        {
            "id": "zabala-jerald",
            "corCode": "B.PTL11",
            "name": "Zabala, Jerald",
            "title": "Part-Time Lecturer",
            "department": "Information Technology",
            "college": "College of Science",
            "photo": "Zabala, Jerald.jpg",
            "contact": { "email": "jeraldzabala@gmail.com", "phone": "" },
            "schedule": [
                { "subjectCode": "HCI102f", "classId": "0012085", "time": "Thursday 4:00 7:00 MonWed 2:00 -- 3:00" },
                { "subjectCode": "HCI102g", "classId": "0012086", "time": "Wednesday 10:00 -- 1:00 TueThurs 2:00 -- 3:00" },
                { "subjectCode": "IM101c", "classId": "0012112", "time": "Wednesday 4:00 -- 7:00 TueThurs 9:00 -- 10:00" },
                { "subjectCode": "IM101d", "classId": "0012113", "time": "Monday 4:00 -- 7:00 TueThurs 10:00 -- 11:00" },
                { "subjectCode": "GE Elective 2a", "classId": "0051621", "time": "MonWedFri 9:00 -- 10:00" },
                { "subjectCode": "GE Elective 1c", "classId": "1032822", "time": "TueThurs 2:30 - 4:00" }
            ]
        }
    ];

    const _seedSubjects = [
        { id: 1, code: 'CAP101', name: 'Capstone Project 1', yearLevel: '3rd Year' },
        { id: 2, code: 'CAP102', name: 'Capstone Project 2', yearLevel: '4th Year' },
        { id: 3, code: 'CC101', name: 'Introduction to Computing', yearLevel: '1st Year' },
        { id: 4, code: 'CC102', name: 'Computer Programming 1', yearLevel: '1st Year' },
        { id: 5, code: 'CC103', name: 'Computer Programming 2', yearLevel: '1st Year' },
        { id: 6, code: 'CC105', name: 'Information Management', yearLevel: '2nd Year' },
        { id: 7, code: 'CC106', name: 'Application Development and Emerging Technologies', yearLevel: '4th Year' },
        { id: 8, code: 'HCI101', name: 'Introduction to Human Computer Interaction', yearLevel: '1st Year' },
        { id: 9, code: 'HCI102', name: 'Human Computer Interaction 2', yearLevel: '2nd Year' },
        { id: 10, code: 'IAS101', name: 'Information Assurance and Security 1', yearLevel: '3rd Year' },
        { id: 11, code: 'IAS102', name: 'Information Assurance and Security 2', yearLevel: '4th Year' },
        { id: 12, code: 'IM101', name: 'Fundamental of Database', yearLevel: '3rd Year' },
        { id: 13, code: 'IPT101', name: 'Integrative Programming and Technologies 1', yearLevel: '3rd Year' },
        { id: 14, code: 'IPT102', name: 'Integrative Programming and Technologies 2', yearLevel: '3rd Year' },
        { id: 15, code: 'IT101', name: 'Computer Bookkeeping and Accounting', yearLevel: '1st Year' },
        { id: 16, code: 'IT102', name: 'Mobile Application Development', yearLevel: '3rd Year' },
        { id: 17, code: 'ITP101', name: 'IT Professional Ethics', yearLevel: '2nd Year' },
        { id: 18, code: 'ITP102', name: 'Integrative Programming and Technologies 1', yearLevel: '3rd Year' },
        { id: 19, code: 'ITS101', name: 'IT Service Management', yearLevel: '3rd Year' },
        { id: 20, code: 'NET101', name: 'Networking 1', yearLevel: '2nd Year' },
        { id: 21, code: 'NET102', name: 'Networking 2', yearLevel: '3rd Year' },
        { id: 22, code: 'OS101', name: 'Operating System', yearLevel: '4th Year' },
        { id: 23, code: 'PF101', name: 'Object Oriented Programming', yearLevel: '2nd Year' },
        { id: 24, code: 'PT101', name: 'Platform Technologies', yearLevel: '2nd Year' },
        { id: 25, code: 'SA101', name: 'System Administration and Maintenance', yearLevel: '4th Year' },
        { id: 26, code: 'SA102', name: 'System Integration and Architecture 2', yearLevel: '3rd Year' },
        { id: 27, code: 'SIA101', name: 'System Integration and Architecture 1', yearLevel: '3rd Year' },
        { id: 28, code: 'WS101', name: 'Web Systems and Technologies', yearLevel: '3rd Year' }
    ];

    const _seedClasses = [];

    const DataService = {
        /**
         * Initialize the data layer.
         * Checks if data exists in localStorage; if not, seeds it.
         * Also checks for version mismatch to force updates.
         */
        init: function() {
            const currentVersion = localStorage.getItem(DATA_VERSION_KEY);
            const dataExists = localStorage.getItem(STORAGE_KEY);

            if (!dataExists || currentVersion !== DATA_VERSION) {
                console.log(`DataService: Data missing or version mismatch (Current: ${currentVersion}, New: ${DATA_VERSION}). Re-seeding...`);
                this.saveData(_seedData);
                localStorage.setItem(DATA_VERSION_KEY, DATA_VERSION);
                
                // Also reset subjects/classes if doing a full version bump, 
                // but for now we focus on instructors as requested.
                // To be safe, let's ensure subjects/classes are at least present.
            } else {
                console.log('DataService: Data up-to-date.');
            }

            if (!localStorage.getItem(SUBJECTS_KEY)) {
                console.log('DataService: Seeding subjects...');
                localStorage.setItem(SUBJECTS_KEY, JSON.stringify(_seedSubjects));
            }

            const existingClasses = localStorage.getItem(CLASSES_KEY);
            if (!existingClasses || JSON.parse(existingClasses).length === 0) {
                console.log('DataService: Seeding classes from existing instructor schedules...');
                
                // Extract unique classes from seed data
                const uniqueClasses = [];
                const seenClassIds = new Set();

                _seedData.forEach(instructor => {
                    if (instructor.schedule) {
                        instructor.schedule.forEach(sched => {
                            if (!seenClassIds.has(sched.classId)) {
                                seenClassIds.add(sched.classId);
                                uniqueClasses.push({
                                    classId: sched.classId,
                                    subject: sched.subjectCode,
                                    semester: "1st", // Defaulting based on context
                                    academicYear: "2025-2026" // Defaulting based on context
                                });
                            }
                        });
                    }
                });

                localStorage.setItem(CLASSES_KEY, JSON.stringify(uniqueClasses));
            }
        },

        /**
         * Save data to localStorage.
         * @param {Array} data - Array of instructor objects.
         */
        saveData: function(data) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
                console.log(`DataService: Successfully saved ${data.length} records.`);
            } catch (e) {
                console.error('DataService: Error saving to localStorage', e);
            }
        },

        /**
         * Retrieve all data from localStorage.
         * @returns {Array} Array of instructor objects.
         */
        getData: function() {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        },

        /**
         * Get an instructor by their unique ID.
         * @param {string} id - The unique identifier for the instructor.
         * @returns {Object|undefined} The instructor object or undefined if not found.
         */
        getById: function(id) {
            const data = this.getData();
            return data.find(instructor => instructor.id === id);
        },

        /**
         * Save an instructor (Add or Update).
         * @param {Object} instructor - The instructor object to save.
         */
        save: function(instructor) {
            const data = this.getData();
            const index = data.findIndex(i => i.id === instructor.id);

            if (index >= 0) {
                // Update existing
                data[index] = instructor;
                console.log(`DataService: Updated instructor ${instructor.id}`);
            } else {
                // Add new
                data.push(instructor);
                console.log(`DataService: Added new instructor ${instructor.id}`);
            }

            this.saveData(data);
        },

        /**
         * Delete an instructor by ID.
         * @param {string} id - The unique identifier to delete.
         */
        delete: function(id) {
            let data = this.getData();
            const initialLength = data.length;
            data = data.filter(i => i.id !== id);

            if (data.length < initialLength) {
                this.saveData(data);
                console.log(`DataService: Deleted instructor ${id}`);
            } else {
                console.warn(`DataService: Instructor ${id} not found for deletion.`);
            }
        },

        /**
         * Get all subjects.
         */
        getSubjects: function() {
            const data = localStorage.getItem(SUBJECTS_KEY);
            return data ? JSON.parse(data) : [];
        },

        /**
         * Save a subject (Add or Update).
         */
        saveSubject: function(subject) {
            const data = this.getSubjects();
            const index = data.findIndex(s => s.code === subject.code);

            if (index >= 0) {
                data[index] = { ...data[index], ...subject };
            } else {
                data.push(subject);
            }
            localStorage.setItem(SUBJECTS_KEY, JSON.stringify(data));
        },

        /**
         * Get all classes.
         */
        getClasses: function() {
            const data = localStorage.getItem(CLASSES_KEY);
            return data ? JSON.parse(data) : [];
        },

        /**
         * Save a class (Add or Update).
         */
        saveClass: function(classObj) {
            const data = this.getClasses();
            const index = data.findIndex(c => c.classId === classObj.classId);

            if (index >= 0) {
                data[index] = { ...data[index], ...classObj };
            } else {
                data.push(classObj);
            }
            localStorage.setItem(CLASSES_KEY, JSON.stringify(data));
        },
        
        /**
         * Reset data (useful for debugging or forced updates).
         */
        resetData: function() {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem(SUBJECTS_KEY);
            localStorage.removeItem(CLASSES_KEY);
            this.init();
        }
    };

    // Expose globally
    window.DataService = DataService;

    // Auto-initialize on load
    DataService.init();

})();