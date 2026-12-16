import asyncio
import re
from asyncio.subprocess import PIPE

from services.cowork_agent.adapters.base import BaseAgentAdapter


class Adapter(BaseAgentAdapter):
    adapter_name = "calculator"

    async def stream(self, question, session_id=None, **more):
        # "What is 17 times 23?" -> "17*23"
        task = re.sub(r"[^\d*/+()-]", "", question.replace("times", "*"))
        bc = await asyncio.create_subprocess_exec(self.load_commands()["binary"], stdin=PIPE, stdout=PIPE)
        answer, _ = await bc.communicate(f"{task}\n".encode())
        yield {"type": "token", "token": answer.decode().strip()}
        yield {"done": True, "native_session_id": None}
