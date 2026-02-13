interface AreaNumber {
  height: number;
  width: number;
}

// interface AreaString {
//   height: string;
//   width: string;
// }
//? Copy Paste kora  lagshe so amra dynamically eta korte pari mapped diye

type IAreaString = {
  [key in keyof AreaNumber]: string;
};

const area1: IAreaString = {
  height: "tamim",
  width: "tamim",
};

/* //! Uporer example eh type casting sudu string diyei hobe kintu amader onno type 
    dorkar hole dynamic korte hobe 
    */
interface IArea {
  height: string;
  width: number;
}

type AreaString<T> = {
  [key in keyof T]: T[key];
};

const area2: AreaString<IArea> = {
  height: "tamim",
  width: 34,
};
