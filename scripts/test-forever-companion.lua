-- Run from repository root: lua scripts/test-forever-companion.lua
local frames = {}
function CreateFrame()
  local frame = {RegisterEvent = function() end, SetScript = function(self, _, handler) self.handler = handler end}
  frames[#frames+1] = frame
  return frame
end
SlashCmdList = {}
local guid, first, surname, realm = "Player-1", "Yetanother", "Example", "PvE"
local timestamp = 200
function UnitGUID() return guid end
function UnitName() return first, surname end
function GetUnitName() return first .. " " .. surname end
function RegionalUniqueNamesEnabled() return true end
function UnitClass() return "Paladin" end
function UnitLevel() return 12 end
function GetMoney() return 12345 end
function GetRealmName() return realm end
function UnitFactionGroup() return "Alliance" end
function time() return timestamp end
LotusRoster = {[guid] = "LC3|Yetanother|PvE|Paladin|12|3|12345|0|100|PvE|Alliance"}
LotusDetails = {
  [guid.."bank"] = "LC2|Yetanother|PvE|bank|90|Bag;1",
  ["Player-2bank"] = "LC2|Yetanother|PvE|bank|95|Other;1",
}
dofile("src-tauri/src/LotusCompanion.lua")
frames[1].handler()
assert(LotusRoster[guid] == "LC3|Yetanother Example|PvE|Paladin|12|0|12345|0|200|PvE|Alliance|100")
assert(LotusDetails[guid.."bank"] == "LC2|Yetanother Example|PvE|bank|90|Bag;1")
assert(LotusDetails["Player-2bank"] == "LC2|Yetanother|PvE|bank|95|Other;1")
timestamp = 201
frames[1].handler()
assert(LotusRoster[guid]:match("|201|PvE|Alliance|100$"))
-- Snapshot records must carry the same full identity.
C_Container = {GetContainerNumSlots = function() return 0 end, GetContainerItemInfo = function() end}
frames[2].handler(nil,"PLAYER_LOGIN")
assert(LotusDetails[guid.."inventory"] == "LC2|Yetanother Example|PvE|inventory|201")
-- Fallback if GetUnitName is absent.
guid, surname = "Player-2", "Different"
GetUnitName = nil
frames[1].handler()
assert(LotusRoster[guid]:match("^LC3|Yetanother Different|"))
-- Retail's second return is a realm, not a surname.
guid, surname, realm = "Player-3", "Silvermoon", "Silvermoon"
RegionalUniqueNamesEnabled = nil
frames[1].handler()
assert(LotusRoster[guid]:match("^LC3|Yetanother|Silvermoon|"))
print("Forever full-name, GUID-safe bank migration, snapshots and Retail compatibility passed")
