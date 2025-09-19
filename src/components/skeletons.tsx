"use client";

import { useRouter } from "next/navigation";
import { FiArrowLeft, FiEdit2 } from "react-icons/fi";
import Button from "./button";
import Image from "next/image";
import { User } from "@/types/users";

interface ITable {
  data: User[];
}

const SkeletonButton = () => (
  <div className="py-3 px-5 bg-gray-200 rounded-full dark:bg-dark-elements max-w-[100px] ">
    <SkeletonText/>
  </div>
);

const SkeletonAvatar = () => (
  <div className="w-10 h-10 dark:bg-dark-elements bg-gray-200 rounded-sm" />
);

const SkeletonText = () => (
  <div className="h-2 bg-gray-200 rounded-full dark:bg-dark-elements max-w-[360px] "></div>
);

const Row = () => (
  <tr className="bg-white border-b dark:bg-dark-background  border-gray-200 dark:border-dark-borders">
    <th scope="row" className="px-6 py-4 whitespace-nowrap ">
     <SkeletonAvatar />
    </th>
    <td className="px-6 py-4">
      <SkeletonText />
    </td>
    <td className="px-6 py-4">
      <SkeletonText />
    </td>
    <td className="px-6 py-4">
      <SkeletonText />
    </td>
    <td className="px-6 py-4">
      <SkeletonButton />
    </td>
  </tr>
);

export const TableSkeleton = () => {
  const router = useRouter();

  return (
    <div className="relative overflow-x-auto animate-pulse">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-dark-elements dark:text-gray-400">
          <tr>
            <th scope="col" className="px-6 py-3">
              <SkeletonText />
            </th>
            <th scope="col" className="px-6 py-3">
              <SkeletonText />
            </th>
            <th scope="col" className="px-6 py-3">
              <SkeletonText />
            </th>
            <th scope="col" className="px-6 py-3">
              <SkeletonText />
            </th>
            <th scope="col" className="px-6 py-3">
              <SkeletonText />
            </th>
          </tr>
        </thead>
        <tbody>
          <Row />
          <Row />
          <Row />
          <Row />
          <Row />
          <Row />
          <Row />
          <Row />
          <Row />
          <Row />
        </tbody>
      </table>
    </div>
  );
};
