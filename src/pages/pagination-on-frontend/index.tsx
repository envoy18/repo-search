import { useSelector } from "react-redux";
import { LoadingIndicator } from "../../components/loading-indicator"
import { Search } from "../../components/search"
import { Table } from "../../components/table"
import { Nav } from "../../components/nav";

import { selectGithubSearch } from "../../store/features/github-search/selectors";

export const PaginationOnFrontend: React.FC = () => {
    const { items } = useSelector(selectGithubSearch);

    return (
        <div>
            <Nav />
            <LoadingIndicator />
            <Search />
            <Table data={items}/>
        </div>
    )
}