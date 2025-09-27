import { useSelector } from "react-redux";
import { selectLoadingIndicatorVisibility } from "../../store/features/loading-indicator/selectors";
import { LoadingOutlined } from "@ant-design/icons";

export const LoadingIndicator: React.FC = () => {
    const isVisible = useSelector(selectLoadingIndicatorVisibility);
    
    return (
        isVisible && (
            <div className="w-full h-full fixed top-0 bg-black text-white opacity-50 text-center content-center z-150">
                <LoadingOutlined className="text-8xl text-center"/>
            </div>
        )
    )
}