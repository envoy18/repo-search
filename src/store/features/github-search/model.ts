export type GithubSearchState = {
    totalCount: number;
    incompleteResults: boolean;
    items: GithubSearchResult[];
}

export interface GithubOwner {
    login: string;
    id: number;
    html_url: string;
}

export interface GithubSearchResult {
    id: number;
    node_id: string;
    name: string;
    full_name: string;
    private: boolean;
    html_url: string;
    owner: GithubOwner
    description: string;
}