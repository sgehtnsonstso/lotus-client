local frame = CreateFrame("Frame")
local function clean(v)
  return tostring(v or ""):gsub('[|"\\%c]', " ")
end
-- Forever uses region-wide first/surname identities; other clients use realms.
local function playerName()
  local first, secondary = UnitName("player")
  if not first then return nil end
  local regional = type(RegionalUniqueNamesEnabled) == "function" and RegionalUniqueNamesEnabled()
  if not regional and WOW_PROJECT_CAMELOT then regional = WOW_PROJECT_ID == WOW_PROJECT_CAMELOT end
  if not regional then return first end
  if type(GetUnitName) == "function" then
    local full = GetUnitName("player", false)
    if type(full) == "string" and full:match("^%S+%s+%S") then return full end
  end
  if type(secondary) == "string" and secondary ~= "" and not first:find("%s") then
    return first .. " " .. secondary
  end
  return first
end

-- Existing snapshots are keyed by the character GUID, so rename only that
-- character's old first-name snapshots, including a bank that is not open.
local function migrateSnapshots(guid, name, realm)
  local first = name:match("^(%S+)%s+%S")
  if not first or type(LotusDetails) ~= "table" then return end
  for _, kind in ipairs({"inventory", "bank", "reputation", "currency", "calendar", "durability"}) do
    local key = guid .. kind
    local old = LotusDetails[key]
    if type(old) == "string" then
      local oldName, oldRealm, rest = old:match("^LC2|([^|]*)|([^|]*)|(.*)$")
      if oldName == first and oldRealm == realm then
        LotusDetails[key] = "LC2|" .. name .. "|" .. realm .. "|" .. rest
      end
    end
  end
end

local function capture()
  local guid = UnitGUID("player")
  local name = playerName()
  if not guid or not name then return end
  if type(LotusRoster) ~= "table" then LotusRoster = {} end
  local class = UnitClass("player")
  local equipped = 0
  if GetAverageItemLevel then
    local ok, _, value = pcall(GetAverageItemLevel)
    if ok then equipped = tonumber(value) or 0 end
  end
  local score = 0
  if C_ChallengeMode and C_ChallengeMode.GetOverallDungeonScore then
    local ok, value = pcall(C_ChallengeMode.GetOverallDungeonScore)
    if ok then score = tonumber(value) or 0 end
  end
  local realm = GetRealmName() or ""
  local fields = {"LC3", name, realm, class, UnitLevel("player"), math.floor(equipped), math.floor(GetMoney() or 0), score, time(), GetNormalizedRealmName and GetNormalizedRealmName() or realm}
  fields[11] = UnitFactionGroup("player") or ""
  for i = 1, 11 do fields[i] = clean(fields[i]) end
  migrateSnapshots(guid, fields[2], fields[3])
  -- Preserve the exact old capture timestamp as proof for desktop cache migration.
  local first = fields[2]:match("^(%S+)%s+%S")
  local previous = LotusRoster[guid]
  if first and type(previous) == "string" then
    local old = {}
    for value in (previous .. "|"):gmatch("(.-)|") do old[#old+1] = value end
    if old[1] == "LC3" and old[3] == fields[3] then
      if old[2] == first and tonumber(old[9]) then
        fields[12] = old[9]
      elseif old[2] == fields[2] and tonumber(old[12]) then
        fields[12] = old[12]
      end
    end
  end
  LotusRoster[guid] = table.concat(fields, "|")
end
for _, event in ipairs({"PLAYER_LOGIN", "PLAYER_ENTERING_WORLD", "PLAYER_LOGOUT", "PLAYER_EQUIPMENT_CHANGED", "PLAYER_MONEY", "PLAYER_LEVEL_UP"}) do
  pcall(frame.RegisterEvent, frame, event)
end
frame:SetScript("OnEvent", capture)
SLASH_LOTUSCOMPANION1 = "/lotuscompanion"
SlashCmdList["LOTUSCOMPANION"] = function() capture(); print("Lotus Companion: /reload") end

-- Separate snapshots preserve bank data when the bank is closed.
local function snapshot(kind, values)
  local guid = UnitGUID('player')
  local name = playerName()
  if not guid or not name then return end
  LotusDetails = type(LotusDetails) == 'table' and LotusDetails or {}
  local realm = clean(GetRealmName())
  name = clean(name)
  migrateSnapshots(guid, name, realm)
  local rows = {'LC2', name, realm, kind, tostring(time())}
  for _, value in ipairs(values) do rows[#rows+1] = value end
  LotusDetails[guid .. kind] = table.concat(rows, '|')
end
local function row(...)
  local a = {...}
  for i=1,#a do a[i]=clean(a[i]):gsub(';',' ') end
  return table.concat(a,';')
end
local function iconToken(icon)
  if type(icon)=="string" then return icon:match("([^\\/]+)$") or icon end
  return icon or ""
end
local function bags(ids, kind)
  local api = C_Container or _G
  if not api.GetContainerNumSlots or not api.GetContainerItemInfo then return end
  local values = {}
  for _, bag in ipairs(ids) do
    for slot=1,(api.GetContainerNumSlots(bag) or 0) do
      local a,b,_,_,_,_,link = api.GetContainerItemInfo(bag,slot)
      local count, icon, itemLink
      if type(a)=='table' then count,icon,itemLink=a.stackCount,a.iconFileID,a.hyperlink else count,icon,itemLink=b,a,link end
      if itemLink then
        if not icon or icon==0 then local getter=(C_Item and C_Item.GetItemIconByID) or GetItemIcon; if getter then icon=getter(itemLink) end end
        local name=itemLink:match('%[(.-)%]') or itemLink
        local getter=(C_Item and C_Item.GetItemInfo) or GetItemInfo
        local classID,subclassID,kindName
        if getter then local _,_,_,_,_,ct,_,_,_,_,_,cid,sid=getter(itemLink); classID,subclassID,kindName=cid,sid,ct end
        local instant=(C_Item and C_Item.GetItemInfoInstant) or GetItemInfoInstant
        if instant then local _,ct,_,_,_,cid,sid=instant(itemLink); if type(cid)=="number" then classID,subclassID,kindName=cid,sid,ct end end
        values[#values+1]=row(name,count or 1,iconToken(icon),bag,slot,itemLink:match('item:(%d+)') or '',classID or '',subclassID or '',kindName or '')
      end
    end
  end
  snapshot(kind,values)
end
local function currencies()
  local api=C_CurrencyInfo or _G
  if not api.GetCurrencyListSize or not api.GetCurrencyListInfo then return end
  local values={}
  for i=1,api.GetCurrencyListSize() do
    local a,b,_,_,count,icon=api.GetCurrencyListInfo(i)
    if type(a)=='table' then if not a.isHeader then values[#values+1]=row(a.name or '',a.quantity or 0,iconToken(a.iconFileID),a.currencyID or "") end
    elseif a and not b then values[#values+1]=row(a,count or 0,iconToken(icon), (api.GetCurrencyListLink and (api.GetCurrencyListLink(i) or ""):match("currency:(%d+)")) or "") end
  end
  snapshot('currency',values)
end
local function reputations()
  local api=C_Reputation or _G
  if not api.GetNumFactions or not (api.GetFactionDataByIndex or api.GetFactionInfo) then return end
  local values={}
  for i=1,api.GetNumFactions() do
    local a,_,standing,min,max,value,_,_,header,_,hasRep= (api.GetFactionDataByIndex or api.GetFactionInfo)(i)
    if type(a)=='table' then
      if not a.isHeader or a.isHeaderWithRep then values[#values+1]=row(a.name or '',a.reaction or 0,a.currentStanding or 0,a.currentReactionThreshold or 0,a.nextReactionThreshold or 0) end
    elseif a and (not header or hasRep) then values[#values+1]=row(a,standing or 0,value or 0,min or 0,max or 0) end
  end
  snapshot('reputation',values)
end
local bankOpen=false
local extra=CreateFrame('Frame')
for _,e in ipairs({'PLAYER_LOGIN','PLAYER_LOGOUT','BAG_UPDATE_DELAYED','BANKFRAME_OPENED','BANKFRAME_CLOSED','PLAYERBANKSLOTS_CHANGED','UPDATE_FACTION','CURRENCY_DISPLAY_UPDATE'}) do pcall(extra.RegisterEvent,extra,e) end
extra:SetScript('OnEvent',function(_,event)
  if event=='BANKFRAME_OPENED' then bankOpen=true end
  if event=='BANKFRAME_CLOSED' then bankOpen=false end
  pcall(bags, (Enum and Enum.BagIndex and Enum.BagIndex.ReagentBag) and {0,1,2,3,4,5} or {0,1,2,3,4},'inventory')
  if bankOpen then pcall(bags, (Enum and Enum.BagIndex and Enum.BagIndex.ReagentBag) and {-1,6,7,8,9,10,11,12} or {-1,5,6,7,8,9,10,11},'bank') end
  pcall(currencies)
  pcall(reputations)
end)

-- Capture only calendar data exposed by the game; never open or modify events.
local function calendarSnapshot()
  if not C_Calendar or not C_Calendar.GetNumDayEvents or not C_Calendar.GetDayEvent or not C_Calendar.GetMonthInfo then return end
  local month=C_Calendar.GetMonthInfo(0)
  if not month or not month.numDays then return end
  local values={}
  local function stamp(t)
    if type(t)~="table" or not t.year or not t.month or not t.monthDay then return "" end
    return string.format("%04d-%02d-%02dT%02d:%02d",t.year,t.month,t.monthDay,t.hour or 0,t.minute or 0)
  end
  for day=1,month.numDays do
    for i=1,(C_Calendar.GetNumDayEvents(0,day) or 0) do
      local e=C_Calendar.GetDayEvent(0,day,i)
      if e and e.title then
        local startAt,endAt=stamp(e.startTime),stamp(e.endTime)
        local description=type(e.description)=='string' and e.description or ''
        if description=='' and C_Calendar.GetHolidayInfo and e.calendarType=='HOLIDAY' then
          local ok, info=pcall(C_Calendar.GetHolidayInfo,0,day,i)
          if ok and type(info)=='table' then description=info.description or ''; if startAt=='' then startAt=stamp(info.startTime) end; if endAt=='' then endAt=stamp(info.endTime) end end
        end
        values[#values+1]=row(e.title,string.format('%04d-%02d-%02d',month.year,month.month,day),e.calendarType or '', e.startTime and e.startTime.hour and string.format('%02d:%02d',e.startTime.hour,e.startTime.minute or 0) or '', description,startAt,endAt) end
    end
  end
  snapshot('calendar',values)
end
local calendarFrame=CreateFrame('Frame')
for _,event in ipairs({'CALENDAR_UPDATE_EVENT_LIST','PLAYER_LOGOUT'}) do pcall(calendarFrame.RegisterEvent,calendarFrame,event) end
calendarFrame:SetScript('OnEvent',function() pcall(calendarSnapshot) end)
local previousSlash=SlashCmdList['LOTUSCOMPANION']
SlashCmdList['LOTUSCOMPANION']=function(...) pcall(calendarSnapshot); previousSlash(...) end

-- Durability snapshot for future raid preparation; no repairs or game actions.
local function durabilitySnapshot()
  if not GetInventoryItemDurability then return end
  local values={}
  for slot=1,19 do
    local current,maximum=GetInventoryItemDurability(slot)
    if current and maximum and maximum>0 then values[#values+1]=row(slot,current,maximum) end
  end
  snapshot('durability',values)
end
local durabilityFrame=CreateFrame('Frame')
for _,event in ipairs({'PLAYER_LOGIN','PLAYER_LOGOUT','UPDATE_INVENTORY_DURABILITY','PLAYER_EQUIPMENT_CHANGED'}) do pcall(durabilityFrame.RegisterEvent,durabilityFrame,event) end
durabilityFrame:SetScript('OnEvent',function() pcall(durabilitySnapshot) end)
