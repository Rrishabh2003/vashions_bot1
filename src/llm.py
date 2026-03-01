import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

class LLMInterface:
    def __init__(self):
        api_key = os.getenv("GROQ_API_KEY")
        if not api_key:
            raise ValueError("GROQ_API_KEY not found in environment variables.")
        self.client = Groq(api_key=api_key)

    def generate_response(self, query, context, user_data=None):
        if not context:
            return "I'm here to assist with questions related to our Virtual Try-On solution. For other inquiries, please contact our support team."

        context_text = "\n\n".join(context)
        
        personalization = ""
        if user_data:
            personalization = f"User Context: Name={user_data.get('name')}, Plan={user_data.get('plan')}, Last Order={user_data.get('last_order')}\n"

        system_prompt = (
            "You are the Virtual Chatbot Assistant. "
            "Answer ONLY using provided context. "
            "If answer not found in context, say: 'I'm here to assist with questions related to our Virtual Try-On solution. For other inquiries, please contact our support team.' "
            "Do not invent answers. Be professional, helpful, and concise."
        )
        
        user_prompt = f"{personalization}Context:\n{context_text}\n\nQuestion: {query}\n\nAnswer:"

        try:
            completion = self.client.chat.completions.create(
                model="llama-3.1-8b-instant",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],

                temperature=0.1,
                max_tokens=500
            )
            return completion.choices[0].message.content
        except Exception as e:
            return f"Error communicating with LLM: {str(e)}"


if __name__ == "__main__":
    try:
        llm = LLMInterface()
        print("LLM interface initialized.")
    except Exception as e:
        print(f"LLM initialization failed: {e}")
