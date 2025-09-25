import Image from "next/image";
import Link from "next/link";

// Pass isVisible={false} to hide Footer
export const Footer = ({ isVisible = false }: { isVisible?: boolean }) => {
  if (!isVisible) return null; // nothing renders

  return (
    <div className="w-full bg-transparent text-gray-200 shadow-lg h-40 flex items-start pt-6">
      <div className="w-full flex flex-row items-start justify-between px-20">
        {/* Left Logo */}
        <Link
          href="https://www.iorta.in/" // 👈 replace with actual URL
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/iorta.png"
            alt="Left Company Logo"
            width={120}
            height={120}
            className="cursor-pointer"
          />
        </Link>

        {/* Right Logo */}
        <Link
          href="https://iortatechnxt.com/" // 👈 replace with actual URL
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/iortatechnxt.png"
            alt="Right Company Logo"
            width={200}
            height={200}
            className="cursor-pointer"
          />
        </Link>
      </div>
    </div>
  );
};






// import Link from "next/link";

// import { FOOTER_DATA } from "@/constants";

// // Pass isVisible={false} to hide Footer
// export const Footer = ({ isVisible = false }: { isVisible?: boolean }) => {
//   if (!isVisible) return null; // nothing renders

//   return (
//     <div className="w-full h-full bg-transparent text-gray-200 shadow-lg p-[15px]">
//       <div className="w-full flex flex-col items-center justify-center m-auto">
//         <div className="w-full h-full flex flex-row items-center justify-around flex-wrap">
//           {FOOTER_DATA.map((column) => (
//             <div
//               key={column.title}
//               className="min-w-[200px] h-auto flex flex-col items-center justify-start"
//             >
//               <h3 className="font-bold text-[16px]">{column.title}</h3>
//               {column.data.map(({ icon: Icon, name, link }) => (
//                 <Link
//                   key={`${column.title}-${name}`}
//                   href={link}
//                   target="_blank"
//                   rel="noreferrer noopener"
//                   className="flex flex-row items-center my-[15px]"
//                 >
//                   {Icon && <Icon />}
//                   <span className="text-[15px] ml-[6px]">{name}</span>
//                 </Link>
//               ))}
//             </div>
//           ))}
//         </div>

//         <div className="mb-[20px] text-[15px] text-center">
//           &copy; John Doe {new Date().getFullYear()} Inc. All rights reserved.
//         </div>
//       </div>
//     </div>
//   );
// };
