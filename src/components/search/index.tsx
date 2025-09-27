import { useState } from "react";

import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";
import { searchGithubRepo, type searchGithubApiPayload } from "../../store/features/github-search/api";
import { setLoadingIndicatorVisibilty } from "../../store/features/loading-indicator";

export const Search: React.FC = () => {
    const errorStyle = "focus:border-red-500 focus:outline focus:outline-red-500 border-red-500";
    const [searchText, setSearchText] = useState("");
    const [hasError, setHasError] = useState(false);
    const dispatch = useDispatch<AppDispatch>();

    const submit = () => {
        if (!(searchText.length > 0)) {
            setHasError(true);
            return;
        }

        const payload: searchGithubApiPayload = {
            queryParam: searchText
        }
        dispatch(setLoadingIndicatorVisibilty(true));
        dispatch(searchGithubRepo(payload)).finally(() => { 
            setTimeout(() => {
                dispatch(setLoadingIndicatorVisibilty(false));
            }, 300);
        });
    }

    const onTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(e.target.value);
        if (hasError) {
            setHasError(false);
        }
    }

    const onInputBlur = () => {
        if (!(searchText.length > 0)) {
            setHasError(true);
            return;
        }
        setHasError(false);
    }

    const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            submit();
        }
    };

    return (
        <div className="flex flex-col gap-2 p-4 pt-8 w-full">
            <div className="w-full flex flex-row gap-2">
                <input type="text" 
                    className={`w-full border border-gray-300 p-2 rounded-lg 
                        ${hasError ? errorStyle : ""}`
                    }
                    placeholder="Search something to start..." 
                    onChange={onTextChange}
                    onBlur={() => onInputBlur()}
                    onKeyDown={onInputKeyDown}
                />
                <button onClick={() => submit()} className="bg-primary text-primary-btn">
                    Search
                </button>
            </div>
            {hasError && (
                <p className="text-sm italic text-red-500">
                    Search field cannot be empty.
                </p>
            )}
        </div>
    )
}