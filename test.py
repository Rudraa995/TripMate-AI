from Tools.tavily_tool import tavily_search
from Tools.flight_tool import search_flights

rs = search_flights("Plan a 7 days nepal trip from Bangladesh")
print(rs)


#res = tavily_search("best hotels in india")
#print(res)