from Tools.tavily_tool import tavily_search
from Tools.flight_tool import search_flights
from backend import run_travel_agent

user_input = input("Enter your travel request: ")

res = run_travel_agent(
    user_input = user_input,
    thread_id = "test_user"
)
print("final response:\n")
print(res["answer"])


#rs = search_flights("Plan a 7 days nepal trip from Bangladesh")
#print(rs)


#res = tavily_search("best hotels in india")
#print(res)