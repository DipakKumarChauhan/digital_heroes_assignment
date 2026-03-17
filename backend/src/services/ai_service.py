import google.generativeai as genai
from src.core.config import settings
from src.core.logging_config import logger

class AIService:
    """
    Service for interacting with Google Gemini AI.
    """
    def __init__(self):
        self.enabled = False
        if settings.GEMINI_API_KEY:
            try:
                genai.configure(api_key=settings.GEMINI_API_KEY)
                self.model = genai.GenerativeModel('gemini-pro')
                self.enabled = True
                logger.info("ai_service_init", status="success", provider="Gemini")
            except Exception as e:
                logger.error("ai_service_init_failed", error=str(e))

    async def optimize_copy(self, text: str, context: str = "e-commerce product description") -> str:
        """
        Optimizes text for e-commerce conversions using Gemini.
        """
        if not self.enabled:
            return text + " (AI Optimization disabled: No API Key)"

        prompt = f"Optimize the following {context} to be more engaging and conversion-focused for a premium skincare brand. Keep it concise:\n\n{text}"
        
        try:
            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            logger.error("ai_optimization_failed", error=str(e))
            return text

ai_service = AIService()
