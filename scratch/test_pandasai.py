import os
import sys
import logging

# Ensure project root is in sys.path
_PROJECT_ROOT = "/app"
sys.path.insert(0, _PROJECT_ROOT)

from dotenv import load_dotenv
load_dotenv(os.path.join(_PROJECT_ROOT, ".env"))

import pandas as pd
from case_1_operations.src.data_loader import DataLoader
from case_1_operations.src.pandasai_engine import PandasAIEngine

# Enable Python logging
logging.basicConfig(level=logging.INFO)
logging.basicConfig(level=logging.INFO)

def main():
    try:
        print("Loading data...")
        data_loader = DataLoader(os.path.join(_PROJECT_ROOT, "case_1_operations", "data", "Sistema de Análisis Inteligente para Operaciones Rappi - Dummy Data (2).xlsx"))
        
        print("Initializing engine...")
        engine = PandasAIEngine(data_loader)
        
        print("Running query...")
        question = "Compara el Perfect Order entre zonas Wealthy y Non Wealthy"
        
        # Override the timeout temporarily to see what it does
        # PandasAIEngine hardcodes QUERY_TIMEOUT_SECONDS = 45
        import case_1_operations.src.pandasai_engine as pe
        pe.QUERY_TIMEOUT_SECONDS = 120
        
        result = engine.ask(question)
        print("\n\n--- RESULT ---")
        print(f"Success: {result['success']}")
        print(f"Error: {result['error']}")
        print(f"Answer: {result['answer']}")
        if result['data'] is not None:
            print("Data:")
            print(result['data'].head())
            
    except Exception as e:
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
