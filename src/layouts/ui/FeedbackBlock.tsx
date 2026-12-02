
import "../../styles/feedback-block.css"

interface FeedbackBlockProps {
    message: string;
    onRetry?: () => void;
}

function FeedbackBlock({ message, onRetry }: FeedbackBlockProps) {
    return (
        <div className="feedback-block" role="alert">
            <div className="feedback-block__icon" aria-hidden="true">
                !
            </div>

            <h3 className="feedback-block__title">
                Não foi possível carregar as informações
            </h3>

            <p className="feedback-block__message">
                {message}
            </p>

            {onRetry && (
                <button
                    type="button"
                    className="feedback-block__button"
                    onClick={onRetry}
                >
                    Tentar novamente
                </button>
            )}
        </div>
    );
}

export default FeedbackBlock;
