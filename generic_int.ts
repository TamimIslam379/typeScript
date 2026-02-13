// interface IDeveloper<T, X = null> {

//   name: string;
//   computer: {
//     brand: string;
//     model: string;
//     releaseYear: number;
//   };
//   smartWatch: T;
//   bike?: X;
// }

// interface IEmilabWatch {
//   brand: string;
//   model: string;
//   display: string;
// }

// interface IAppleWatch extends IEmilabWatch {
//   heartTrack: boolean;
//   sleepTrack: boolean;
// }

// // শুধু display নিয়ে নতুন type (Omit ব্যবহার করে)
// type IBike = Omit<IEmilabWatch, "display">;

// const poorDeveloper: IDeveloper<IEmilabWatch> = {
//   name: "Tamim Islam",
//   computer: {
//     brand: "Asus",
//     model: "X - 4455",
//     releaseYear: 2023,
//   },
//   smartWatch: {
//     brand: "Emilab",
//     model: "kw66",
//     display: "OLED",
//   },
// };

// const richDeveloper: IDeveloper<IAppleWatch, IBike> = {
//   name: "Tamim Islam",
//   computer: {
//     brand: "Asus",
//     model: "X - 4455",
//     releaseYear: 2023,
//   },
//   smartWatch: {
//     brand: "Apple Watch",
//     model: "kw66",
//     display: "OLED",
//     heartTrack: true,
//     sleepTrack: true,
//   },
//   bike: {
//     brand: "Kawasaki Ninja",
//     model: "H2R",
//   },
// };

