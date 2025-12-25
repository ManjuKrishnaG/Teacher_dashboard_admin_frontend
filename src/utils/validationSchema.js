import * as Yup from "yup"


// Handlers

export const emailValidationSchema = Yup.string()
    .email('Invalid email format')
    .matches(
      /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/, 
      'Invalid email domain (use a valid email format with lowercase letters only)'
    )
    .test(
      'is-allowed-domain',
      'Invalid email domain (use allowed domains like gmail.com, yahoo.com, etc.)',
      (value) => {
        if (!value) return true; 
        const allowedDomains = [
          'cogniitec.com',
          'gmail.com',
          'outlook.com',
          'yahoo.com',
          'hotmail.com',
          'icloud.com',
          'aol.com',
          'protonmail.com',
          'zoho.com',
          'live.com',
          'edu.com',
          'nomrista.com',
          'gov.in',
          'ac.in',
          '*.ac.in',
        ];
        
        const emailParts = value.split('@');
        if (emailParts.length !== 2) return false;
  
        const emailDomain = emailParts[1].toLowerCase(); 
  
        return allowedDomains.some((domain) => {
          if (domain.startsWith('*')) {
            const baseDomain = domain.substring(2); 
            return emailDomain.endsWith(baseDomain); 
          }
          return emailDomain === domain; 
        });
      }
    )
    .required('Email Address is required');
  
export const passwordValidationSchema = Yup.string()
  .min(8, 'Password must be at least 8 characters long')
  .test(
    'password-requirements',
    'Password must be at least 8 characters long, contain an uppercase letter, a lowercase letter, a number, and a special character',
    (value) =>
      /[A-Z]/.test(value) && 
      /[a-z]/.test(value) && 
      /\d/.test(value) && 
      /[!@#$%^&*(),.?":{}|<>]/.test(value) 
  )
  .required('Password is required');


  export const imagevalidation = Yup.mixed()
  .required("File upload is required")
  .test("fileSize", "File size must be less than 2MB", (value) => {
    return value && value.size <=4  * 1024 * 1024; // 2MB
  })
  .test("fileType", "Only JPG, JPEG, PNG formats are allowed", (value) => {
    return (
      value &&
      ["image/jpeg", "image/jpg", "image/png"].includes(value.type)
    );
  });

export const fileValidator = Yup.mixed()
  .test("fileSize", "File size must be less than 50MB", (value) => {
    if (!value) return true; // ✅ No file uploaded → pass
    return value.size <= 50 * 1024 * 1024;
  })
  .test("fileType", "Only PDF format is allowed", (value) => {
    if (!value) return true; // ✅ No file uploaded → pass
    return value.type === "application/pdf";
  });




export const login_validation_Schema = Yup.object({
    email: emailValidationSchema,
    password: passwordValidationSchema,
});

export const temp_confirm_validation_Schema = Yup.object({
    email: emailValidationSchema,
    password: passwordValidationSchema,
    confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required"),
});


export const subject_create_Validation_Schema = Yup.object({
  title: Yup.string().required("Title is required"),
  studentGrade: Yup.string().required("Student grade is required"),
  studentBoarded: Yup.string().required("Student Board is required"),
  fileUploadImg: imagevalidation, // Using the image validation here
});

export const chapter_create_Validation_Schema = Yup.object({
 subjectName: Yup.array()
  .of(Yup.string().required())
  .min(1, "At least one Subject is required")
  .required("Subject Name is required"),

  chapterName: Yup.string().required("Chapter Name is required"),
  // sub_title: Yup.string().required("Sub Title is required"),
 grade: Yup.string().required("Grade is required"),
  board: Yup.string().required("Student board is required"),
  chapterNumber: Yup.string().required("Chapter Number is required"),
  sub_heading: Yup.string().required("Sub heading is required"),
  file: fileValidator.required("Chapter File is required"),
  question_answerFiles: fileValidator.required("Question Files is required"),
  mind_2_matter_Files: fileValidator.required("Mind 2 Matter Files is required"),
  book_back_Files: fileValidator.required("Book Back Files is required"),
});

export const live_class_validationSchema = Yup.object({
  topic: Yup.string()
    .min(3, 'Topic must be at least 3 characters')
    .required('Topic is required'),

  subjectId: Yup.string()
    .required('Subject is required'),

  startDate: Yup.string()
    .required('Start date is required'),

  gradeId: Yup.string()
    .required('Grade is required'),

  // chapterId: Yup.string()
  //   .required('Chapter is required'),

  boardId: Yup.string()
    .required('Board is required'),

  startTime: Yup.string()
    .required("Start time is required")
    .test("allowed-time", "Only 7:00 PM or 8:00 PM is allowed", (value) => {
      if (!value) return false;
      return value === "19:00" || value === "20:00";
    }),
});
