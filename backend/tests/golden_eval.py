import json
import time
from pathlib import Path
from fastapi.testclient import TestClient

from app.api.main import app

client = TestClient(app)

GOLDEN_DATASET = [
    {
        "name": "Link1",
        "url": "https://youtu.be/gI-qXk7XojA?si=hF_IYgpPji46WkAU",
        "questions": [
            "What is Boolean logic, and what are its two possible values?",
            "How do AND, OR and NOT gates differ in their operations?",
            "How does an XOR gate behave when both its inputs are the same?",
            "How can multiple simple logic gates be combined to create complex circuits?",
            "Why are logic gates fundamental to how computers make decisions?",
        ],
    },
    {
        "name": "Link2",
        "url": "https://www.youtube.com/watch?v=1GSjbWt0c9M",
        "questions": [
            "Why do computers use binary instead of the decimal number system?",
            "How does the positional value system work in binary?",
            "How can a sequence of bits represent letters and characters?",
            "What is the difference between a bit and a byte?",
            "How do computers represent different types of information using binary?",
        ],
    },
    {
        "name": "Link3",
        "url": "https://www.youtube.com/watch?v=fpnE6UAfbtU",
        "questions": [
            "What is the difference between CPU registers and RAM?",
            "Why are registers generally faster to access than RAM?",
            "How do latches help a computer store individual bits?",
            "How does a memory address help the CPU access data in RAM?",
            "Why does a CPU need registers when it already has access to RAM?",
        ],
    },
    {
        "name": "Link4",
        "url": "https://www.youtube.com/watch?v=FZGugFqdr60",
        "questions": [
            "What are the major components of a CPU, and what does each component do?",
            "Explain the fetch-decode-execute cycle.",
            "What is the difference between the Arithmetic Logic Unit and the Control Unit?",
            "How do registers help the CPU execute instructions?",
            "What is clock speed, and how does it relate to CPU performance?",
        ],
    },
    {
        "name": "Link5",
        "url": "https://www.youtube.com/watch?v=RU1u-js7db8",
        "questions": [
            "Why did programmers move away from writing programs directly in machine code?",
            "What is assembly language, and how is it different from machine language?",
            "What is the purpose of a compiler?",
            "How does an interpreter differ from a compiler?",
            "How do high-level programming languages make software development easier?",
        ],
    },
    {
        "name": "Link6",
        "url": "https://www.youtube.com/watch?v=l26oaHV7D40",
        "questions": [
            "What is a programming statement, and how does it contribute to program execution?",
            "How do conditional statements control the flow of a program?",
            "What is the difference between a for loop and a while loop?",
            "What are functions, and why are they useful in programming?",
            "How can conditionals, loops and functions work together to solve a problem?",
        ],
    },
    {
        "name": "Link7",
        "url": "https://www.youtube.com/watch?v=rL8X2mlNHPM",
        "questions": [
            "What is an algorithm, and what properties make an algorithm useful?",
            "How do sequence, selection and iteration help describe an algorithm?",
            "How can an algorithm solve a sorting problem?",
            "Why is it important for an algorithm to produce the correct result?",
            "Why should programmers consider the efficiency of an algorithm when solving a problem?",
        ],
    },
    {
        "name": "Link8",
        "url": "https://www.youtube.com/watch?v=O753uuutqH8",
        "questions": [
            "Why is software engineering more than simply writing code?",
            "Why do developers divide large software projects into smaller modules and functions?",
            "What is the purpose of software testing?",
            "What challenges arise when multiple developers work on the same software project?",
            "How does a structured software engineering process help maintain large applications?",
        ],
    },
    {
        "name": "Link9",
        "url": "https://www.youtube.com/watch?v=6-tKOHICqrI",
        "questions": [
            "What is an integrated circuit, and why was it an important development in computing?",
            "What role do transistors play inside integrated circuits?",
            "What does Moore's Law describe?",
            "How did miniaturizing transistors help make computers smaller and more powerful?",
            "What challenges arise as manufacturers attempt to fit more transistors onto a chip?",
        ],
    },
    {
        "name": "Link10",
        "url": "https://www.youtube.com/watch?v=TQCr9RV7twk",
        "questions": [
            "What is the difference between computer memory and long-term storage?",
            "Why do computers use a hierarchy of memory instead of relying on a single type?",
            "What is the difference between volatile and non-volatile memory?",
            "How do RAM, hard drives and SSDs differ in terms of speed and purpose?",
            "Why is there a trade-off between memory speed, storage capacity and cost?",
        ],
    },
    {
            "name": "Link11",
            "url": "https://www.youtube.com/watch?v=ZzDRSxx3zgY",
        "questions": [
            "What business model did Claude recommend, and why was it considered suitable for starting an AI-powered business without showing your face?",
            "How did Mark identify potential businesses to approach, and what criteria did he use to select businesses for his hit list?",
            "What outreach strategy did Claude recommend for convincing businesses to consider his AI-generated promotional content? Why did it suggest offering free samples?",
            "How did Mark use Claude and Higgsfield to create the promotional video for Sharon's Bakery? Explain the concept behind the advertisement.",
            "How much revenue did Mark generate, what were his total expenses, and what was his final profit? Did he achieve his original $1,000 profit target?",
        ],
        },
]


def run_evaluation(gap_seconds: int = 60) -> None:
    report = []
    total = len(GOLDEN_DATASET)

    for idx, item in enumerate(GOLDEN_DATASET, start=1):
        print(f"\n[{idx}/{total}] Processing {item['name']}: {item['url']}", flush=True)
        entry = {
            "name": item["name"],
            "url": item["url"],
            "process_status": None,
            "video_id": None,
            "cached": None,
            "chunk_count": None,
            "summary_chars": 0,
            "qa_results": [],
            "error": None,
        }

        proc_res = client.post("/api/videos/process", json={"url": item["url"]})
        entry["process_status"] = proc_res.status_code

        if proc_res.status_code != 200:
            entry["error"] = proc_res.text
            print(f"  FAILED process ({proc_res.status_code}): {proc_res.text}", flush=True)
            report.append(entry)
        else:
            proc_data = proc_res.json()
            entry["video_id"] = proc_data["video_id"]
            entry["cached"] = proc_data["cached"]
            entry["chunk_count"] = proc_data["chunk_count"]
            entry["summary_chars"] = len(proc_data["summary"])
            print(
                f"  OK video_id={proc_data['video_id']} chunks={proc_data['chunk_count']} "
                f"cached={proc_data['cached']} summary_chars={entry['summary_chars']}",
                flush=True,
            )

            for q_idx, question in enumerate(item["questions"], start=1):
                chat_res = client.post(
                    "/api/chat",
                    json={
                        "video_id": proc_data["video_id"],
                        "question": question,
                        "chat_history": [],
                    },
                )
                if chat_res.status_code == 200:
                    c_data = chat_res.json()
                    no_info = "does not provide enough information" in c_data["answer"].lower()
                    entry["qa_results"].append({
                        "question": question,
                        "status": 200,
                        "sources_count": len(c_data["sources"]),
                        "no_info_fallback": no_info,
                        "answer_preview": c_data["answer"][:200],
                    })
                    print(
                        f"    Q{q_idx}: 200 | sources={len(c_data['sources'])} | fallback={no_info}",
                        flush=True,
                    )
                else:
                    entry["qa_results"].append({
                        "question": question,
                        "status": chat_res.status_code,
                        "error": chat_res.text,
                    })
                    print(f"    Q{q_idx}: ERROR {chat_res.status_code} | {chat_res.text}", flush=True)

            report.append(entry)

        if idx < total:
            print(f"  Sleeping {gap_seconds}s before next link...", flush=True)
            time.sleep(gap_seconds)

    out_path = Path(__file__).parent / "golden_eval_report.json"
    out_path.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(f"\nEvaluation complete! Report saved to {out_path}", flush=True)


if __name__ == "__main__":
    run_evaluation(gap_seconds=60)
