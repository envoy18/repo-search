import { useEffect, useState } from "react";

import type { GithubSearchResult } from "../../store/features/github-search/model";
import { paginate } from "./utils";

import Icon from 'supercons'

export const Table: React.FC<TableProps> = ({ data }) => {
    const itemPerPageOption = [5, 10, 20, 30, 40, 50];
    const [currentPage, setCurrentPage] = useState(1);
    const [tableData, setTableData] = useState<GithubSearchResult[]>([]);
    const [totalPage, setTotalPage] = useState(0);
    const [itemPerPage, setItemPerPage] = useState(10);

    useEffect(() => {
        setCurrentPage(1);
        setTotalPage(Math.ceil(data.length > totalPage ? (data.length / itemPerPage) : 1));
        setTableData(paginate(data, currentPage, itemPerPage));
        document
            .getElementById("table-head")
            ?.scrollIntoView({ behavior: "smooth", block: "start"});
    }, [data, itemPerPage]);

    useEffect(() => {
        setTableData(paginate(data, currentPage, itemPerPage));
    }, [currentPage]);


    const nextPage = () => {
        if (!(currentPage + 1 > totalPage)) {
            setCurrentPage(currentPage + 1);
            document
                .getElementById("table-head")
                ?.scrollIntoView({ behavior: "smooth", block: "start"});
        }
    }

    const previousPage = () => {
        if ((currentPage - 1) > 0) {
            setCurrentPage(currentPage - 1);
            document
                .getElementById("table-head")
                ?.scrollIntoView({ behavior: "smooth", block: "start"});
        }
    }

    const onItemPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setItemPerPage(Number(e.target.value));
    }

    return(
        <div>
            <div className="py-2 px-4 ">
                <div className="pb-20">
                    <div id="table-head" className="flex flex-row justify-end py-2">
                        <p className="p-2">Items per page: </p>
                        <select className="border border-gray-300 p-2 rounded-lg"
                            defaultValue={itemPerPage}
                            onChange={onItemPerPageChange}
                        >
                            {itemPerPageOption.map((opt, index) => (
                                <option key={index} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    </div>
                    <table className="border-collapse border border-gray-400 table-fixed w-full">
                        <thead className="bg-pagination text-[#EDE9FE] sticky top-0">
                            <tr>
                                <th className="border border-gray-300 p-3">
                                    <p className="text-wrap break-all">
                                        Repository
                                    </p>
                                </th>
                                <th className="border border-gray-300 p-3">
                                    <p className="text-wrap break-all">
                                        Owner
                                    </p>
                                </th>
                                <th className="border border-gray-300 p-3">
                                    <p className="text-wrap break-all">
                                        Description
                                    </p>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {tableData.map((item) => 
                                (
                                    <tr className="hover:bg-sky-100">
                                        <td className="border border-gray-300 p-2 text-wrap">
                                            <p className="text-wrap break-all">
                                                <a href={item.html_url} target="_blank">
                                                    {item.full_name}
                                                </a>
                                            </p>    
                                        </td>
                                        <td className="border border-gray-300 p-2 text-wrap">
                                            <p className="text-wrap break-all">
                                                <a href={item.owner.html_url} target="_blank">
                                                    {item.owner.login}
                                                </a> 
                                            </p>
                                        </td>
                                        <td className="border border-gray-300 p-2 text-wrap">
                                            <p className="text-wrap break-all">
                                                {item.description}
                                            </p>
                                        </td>
                                    </tr>
                                )
                            )}
                        </tbody>
                        <tfoot>
                            <tr className="sticky bottom-0">
                                <td colSpan={3}>
                                    <div className="flex flex-row justify-center gap-3 py-1  bg-pagination text-primary-btn">
                                        <button onClick={() => previousPage()} className="focus:outline-none">
                                            <Icon glyph="view-back"/>
                                        </button>  
                                        <p className="p-2 pt-3 text-base">{currentPage} / {totalPage}</p>
                                        <button onClick={() => nextPage()} className="focus:outline-none">
                                            <Icon glyph="view-forward"/>    
                                        </button>   
                                    </div>
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
            
        </div>
    )
}

export type TableProps = {
    data: any[]
}